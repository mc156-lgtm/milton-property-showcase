import { z } from "zod";
import { router, protectedProcedure } from "./_core/trpc";
import { getDb } from "./db";
import { chatConversations, chatMessages } from "../drizzle/schema";
import { eq, and, desc } from "drizzle-orm";
import { invokeLLM } from "./_core/llm";
import { SYSTEM_PROMPT } from "./complianceKnowledge";
import { TRPCError } from "@trpc/server";
import { storagePut } from "./storage";
import { searchOnline } from "./searchHelper";

export const chatRouter = router({
  // Create a new conversation
  createConversation: protectedProcedure
    .input(z.object({
      title: z.string().optional(),
      purpose: z.enum(["property_creation", "content_generation", "code_modification", "general"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const title = input.title || "New Conversation";
      const purpose = input.purpose || "general";

      const [result] = await db.insert(chatConversations).values({
        userId: ctx.user.id,
        title,
        purpose,
        status: "active",
      });

      return { id: Number(result.insertId), title, purpose };
    }),

  // Get all conversations for current user
  getConversations: protectedProcedure
    .query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      const conversations = await db
        .select()
        .from(chatConversations)
        .where(eq(chatConversations.userId, ctx.user.id))
        .orderBy(desc(chatConversations.updatedAt));

      return conversations;
    }),

  // Get a single conversation with messages
  getConversation: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      const [conversation] = await db
        .select()
        .from(chatConversations)
        .where(
          and(
            eq(chatConversations.id, input.id),
            eq(chatConversations.userId, ctx.user.id)
          )
        );

      if (!conversation) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Conversation not found" });
      }

      const messages = await db
        .select()
        .from(chatMessages)
        .where(eq(chatMessages.conversationId, input.id))
        .orderBy(chatMessages.createdAt);

      return { conversation, messages };
    }),

    // Send a message
    sendMessage: protectedProcedure
      .input(
        z.object({
          conversationId: z.number(),
          content: z.string(),
          attachments: z.array(z.string()).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        console.log('[sendMessage] Starting mutation with input:', input);
        const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Verify conversation belongs to user
      const [conversation] = await db
        .select()
        .from(chatConversations)
        .where(
          and(
            eq(chatConversations.id, input.conversationId),
            eq(chatConversations.userId, ctx.user.id)
          )
        );

      if (!conversation) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Conversation not found" });
      }

      console.log('[sendMessage] Saving user message');
      // Save user message
      await db.insert(chatMessages).values({
        conversationId: input.conversationId,
        role: "user",
        content: input.content,
        attachments: input.attachments ? JSON.stringify(input.attachments) : null,
      });

      console.log('[sendMessage] Fetching conversation history');
      // Get conversation history
      const history = await db
        .select()
        .from(chatMessages)
        .where(eq(chatMessages.conversationId, input.conversationId))
        .orderBy(chatMessages.createdAt);
      console.log('[sendMessage] History length:', history.length);

      console.log('[sendMessage] Building messages for LLM');
      // Build messages for LLM
      const messages: Array<any> = [
        { role: "system", content: SYSTEM_PROMPT },
      ];

      for (const msg of history) {
        if (msg.role === "system" || msg.role === "user" || msg.role === "assistant") {
          // Check if message has attachments
          if (msg.attachments && msg.role === "user") {
            try {
              const attachmentUrls = JSON.parse(msg.attachments) as string[];
              const contentParts: Array<{ type: "text" | "image_url"; text?: string; image_url?: { url: string } }> = [
                { type: "text", text: msg.content },
              ];
              
              // Add image attachments
              for (const url of attachmentUrls) {
                // Check if it's an image based on URL or content type
                if (url.match(/\.(jpg|jpeg|png|gif|webp)$/i) || url.includes('image')) {
                  contentParts.push({
                    type: "image_url",
                    image_url: { url },
                  });
                }
              }
              
              messages.push({
                role: msg.role,
                content: contentParts,
              });
            } catch {
              // If parsing fails, just use text content
              messages.push({
                role: msg.role,
                content: msg.content,
              });
            }
          } else {
            messages.push({
              role: msg.role,
              content: msg.content,
            });
          }
        }
      }

      // Define search tool for the AI
      const tools = [
        {
          type: "function" as const,
          function: {
            name: "search_online",
            description: "Search online for real-time information like walk scores, transit distances, neighborhood data, or any current information. Use this when you need up-to-date facts about locations, transit, or property-related data.",
            parameters: {
              type: "object",
              properties: {
                query: {
                  type: "string",
                  description: "The search query, e.g., 'walk score for 123 Main St New York' or 'distance from 456 Broadway to nearest subway'",
                },
              },
              required: ["query"],
            },
          },
        },
      ];

      console.log('[sendMessage] Calling LLM with', messages.length, 'messages');
      // Call LLM with tools
      let response;
      try {
        response = await invokeLLM({ messages, tools });
        console.log('[sendMessage] LLM Response received:', JSON.stringify(response, null, 2));
      } catch (error) {
        console.error("LLM invocation error:", error);
        throw new TRPCError({ 
          code: "INTERNAL_SERVER_ERROR", 
          message: `Failed to generate AI response: ${error instanceof Error ? error.message : 'Unknown error'}` 
        });
      }
      
      if (!response || !response.choices || response.choices.length === 0) {
        console.error("Invalid response structure:", response);
        throw new TRPCError({ 
          code: "INTERNAL_SERVER_ERROR", 
          message: "Invalid AI response format - no choices returned" 
        });
      }
      
      let assistantMessage = response.choices[0]?.message?.content || "I apologize, but I couldn't generate a response.";
      
      // Handle tool calls
      if (response.choices[0]?.message?.tool_calls) {
        const toolCalls = response.choices[0].message.tool_calls;
        
        // Execute each tool call
        for (const toolCall of toolCalls) {
          if (toolCall.function.name === "search_online") {
            try {
              const args = JSON.parse(toolCall.function.arguments);
              const searchResult = await searchOnline(args.query);
              
              // Add search results as a system message for context
              messages.push({
                role: "user",
                content: `[Search Results for "${args.query}"]: ${searchResult}\n\nBased on these search results, please provide your response.`
              });
            } catch (error) {
              console.error("Tool call error:", error);
            }
          }
        }
        
        // Get final response with tool results
        console.log('[sendMessage] Calling LLM again with tool results, messages count:', messages.length);
        console.log('[sendMessage] Last message:', JSON.stringify(messages[messages.length - 1], null, 2));
        try {
          // Don't pass tools on second call to avoid tool calling loop
          response = await invokeLLM({ messages });
          console.log('[sendMessage] Second LLM Response received:', JSON.stringify(response, null, 2));
        } catch (error) {
          console.error("Second LLM invocation error:", error);
          throw new TRPCError({ 
            code: "INTERNAL_SERVER_ERROR", 
            message: `Failed to generate AI response after tool call: ${error instanceof Error ? error.message : 'Unknown error'}` 
          });
        }
        
        if (!response || !response.choices || response.choices.length === 0) {
          console.error("Invalid second response structure:", response);
          throw new TRPCError({ 
            code: "INTERNAL_SERVER_ERROR", 
            message: "Invalid AI response format after tool call - no choices returned" 
          });
        }
        
        assistantMessage = response.choices[0]?.message?.content || "I apologize, but I couldn't generate a response.";
      }

      // Save assistant response (convert to string if needed)
      const messageContent = typeof assistantMessage === 'string' 
        ? assistantMessage 
        : JSON.stringify(assistantMessage);
      
      await db.insert(chatMessages).values({
        conversationId: input.conversationId,
        role: "assistant",
        content: messageContent,
      });

      // Update conversation timestamp
      await db
        .update(chatConversations)
        .set({ updatedAt: new Date() })
        .where(eq(chatConversations.id, input.conversationId));

      return { content: typeof assistantMessage === 'string' ? assistantMessage : JSON.stringify(assistantMessage) };
    }),

  // Rename conversation
  renameConversation: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().min(1).max(255),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      await db
        .update(chatConversations)
        .set({ title: input.title })
        .where(
          and(
            eq(chatConversations.id, input.id),
            eq(chatConversations.userId, ctx.user.id)
          )
        );

      return { success: true };
    }),

  // Delete conversation
  deleteConversation: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });

      // Delete messages first
      await db
        .delete(chatMessages)
        .where(eq(chatMessages.conversationId, input.id));

      // Delete conversation
      await db
        .delete(chatConversations)
        .where(
          and(
            eq(chatConversations.id, input.id),
            eq(chatConversations.userId, ctx.user.id)
          )
        );

      return { success: true };
    }),

  // Upload file
  uploadFile: protectedProcedure
    .input(z.object({
      fileName: z.string(),
      fileData: z.string(), // base64 encoded
      contentType: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        // Decode base64
        const buffer = Buffer.from(input.fileData, 'base64');
        
        // Generate unique file key
        const timestamp = Date.now();
        const randomSuffix = Math.random().toString(36).substring(7);
        const fileKey = `chat-uploads/${ctx.user.id}/${timestamp}-${randomSuffix}-${input.fileName}`;
        
        // Upload to S3
        const result = await storagePut(fileKey, buffer, input.contentType);
        
        return { url: result.url, key: result.key };
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        throw new TRPCError({ 
          code: "INTERNAL_SERVER_ERROR", 
          message: `Upload failed: ${errorMsg}` 
        });
      }
    }),
});
