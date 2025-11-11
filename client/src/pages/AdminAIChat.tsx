import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { 
  Plus, 
  Send, 
  Loader2, 
  MessageSquare, 
  Sparkles,
  Paperclip,
  X,
  Pencil,
  Trash2,
  Check
} from "lucide-react";
import { Streamdown } from "streamdown";

export default function AdminAIChat() {
  const { user, loading: authLoading } = useAuth();
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [editingConvId, setEditingConvId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Prevent body scroll when on this page
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // tRPC queries and mutations
  const { data: conversations, refetch: refetchConversations } = trpc.chat.getConversations.useQuery(
    undefined,
    { enabled: !!user && user.role === "admin" }
  );

  const { data: conversationData, refetch: refetchConversation } = trpc.chat.getConversation.useQuery(
    { id: selectedConversationId! },
    { enabled: !!selectedConversationId }
  );

  const createConversation = trpc.chat.createConversation.useMutation({
    onSuccess: (data) => {
      refetchConversations();
      setSelectedConversationId(data.id);
      toast.success("New conversation started");
    },
  });

  const sendMessage = trpc.chat.sendMessage.useMutation({
    onSuccess: () => {
      setMessage("");
      setUploadedFiles([]);
      refetchConversation();
    },
    onError: (error) => {
      toast.error(`Failed to send message: ${error.message}`);
    },
  });

  const renameConversation = trpc.chat.renameConversation.useMutation({
    onSuccess: () => {
      refetchConversations();
      setEditingConvId(null);
      toast.success("Conversation renamed");
    },
  });

  const deleteConversation = trpc.chat.deleteConversation.useMutation({
    onSuccess: () => {
      refetchConversations();
      if (selectedConversationId === editingConvId) {
        setSelectedConversationId(null);
      }
      toast.success("Conversation deleted");
    },
  });

  const uploadFile = trpc.chat.uploadFile.useMutation();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [conversationData?.messages]);

  // Select first conversation by default
  useEffect(() => {
    if (conversations && conversations.length > 0 && !selectedConversationId) {
      setSelectedConversationId(conversations[0].id);
    }
  }, [conversations, selectedConversationId]);

  const handleSendMessage = () => {
    if (!message.trim() && uploadedFiles.length === 0) return;
    if (!selectedConversationId) return;

    sendMessage.mutate({
      conversationId: selectedConversationId,
      content: message,
      attachments: uploadedFiles.length > 0 ? uploadedFiles : undefined,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Access denied. Admin only.</p>
      </div>
    );
  }

  return (
    <div className="fixed top-[80px] left-0 right-0 bottom-0 flex bg-background">
      {/* Sidebar */}
      <div className="w-80 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <Button 
            onClick={() => createConversation.mutate({})} 
            className="w-full"
            disabled={createConversation.isLoading}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Conversation
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-2">
            {conversations?.filter((c) => c.status !== 'archived').map((conv) => (
              <div
                key={conv.id}
                className={`w-full p-3 rounded-lg transition-colors group ${
                  selectedConversationId === conv.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                }`}
              >
                {editingConvId === conv.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      className="flex-1 px-2 py-1 text-sm rounded bg-background text-foreground border"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          renameConversation.mutate({ id: conv.id, title: editingTitle });
                        } else if (e.key === 'Escape') {
                          setEditingConvId(null);
                        }
                      }}
                    />
                    <button
                      onClick={() => renameConversation.mutate({ id: conv.id, title: editingTitle })}
                      className="p-1 hover:bg-background/20 rounded"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingConvId(null)}
                      className="p-1 hover:bg-background/20 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() => setSelectedConversationId(conv.id)}
                      className="flex-1 flex items-start gap-2 text-left"
                    >
                      <MessageSquare className="w-4 h-4 mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{conv.title}</p>
                        <p className="text-xs opacity-70 truncate">
                          {new Date(conv.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </button>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setEditingConvId(conv.id);
                          setEditingTitle(conv.title);
                        }}
                        className="p-1 hover:bg-background/20 rounded"
                        title="Rename"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this conversation?')) {
                            deleteConversation.mutate({ id: conv.id });
                          }
                        }}
                        className="p-1 hover:bg-destructive/20 rounded text-destructive"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversationId ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold">
                {conversationData?.conversation.title || "Chat"}
              </h2>
            </div>

            {/* Messages Area with fixed height */}
            <div className="flex-1 overflow-hidden">
              <ScrollArea ref={scrollRef} className="h-full">
                <div className="p-4 space-y-4">
                  {conversationData?.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <Card className={`max-w-[80%] p-4 ${
                        msg.role === "user" 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted"
                      }`}>
                        {msg.role === "assistant" ? (
                          <Streamdown>{msg.content}</Streamdown>
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        )}
                      </Card>
                    </div>
                  ))}
                  {sendMessage.isLoading && (
                    <div className="flex justify-start">
                      <Card className="max-w-[80%] p-4 bg-muted">
                        <Loader2 className="w-4 h-4 animate-spin" />
                      </Card>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border">
              {uploadedFiles.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {uploadedFiles.map((file, idx) => (
                    <div key={idx} className="flex items-center gap-1 bg-muted px-2 py-1 rounded text-sm">
                      <span className="truncate max-w-[200px]">{file.split('/').pop()}</span>
                      <button onClick={() => setUploadedFiles(files => files.filter((_, i) => i !== idx))}>
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  multiple
                  accept="image/*,.pdf,.doc,.docx,.txt"
                    onChange={async (e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length === 0) return;

                      const maxSize = 10 * 1024 * 1024; // 10MB
                      const oversized = files.filter(f => f.size > maxSize);
                      if (oversized.length > 0) {
                        toast.error(`Files must be under 10MB: ${oversized.map(f => f.name).join(', ')}`);
                        e.target.value = "";
                        return;
                      }

                      toast.info(`Uploading ${files.length} file(s)...`);

                      const uploads = await Promise.all(
                        files.map(async (file) => {
                          try {
                            const buffer = await file.arrayBuffer();
                            const bytes = new Uint8Array(buffer);
                            
                            // Convert to base64 in chunks to avoid stack overflow
                            let base64 = '';
                            const chunkSize = 8192;
                            for (let i = 0; i < bytes.length; i += chunkSize) {
                              const chunk = bytes.slice(i, i + chunkSize);
                              base64 += String.fromCharCode.apply(null, Array.from(chunk));
                            }
                            base64 = btoa(base64);
                            
                            const result = await uploadFile.mutateAsync({
                              fileName: file.name,
                              fileData: base64,
                              contentType: file.type || 'application/octet-stream',
                            });
                            return result.url;
                          } catch (error) {
                            const errorMsg = error instanceof Error ? error.message : 'Unknown error';
                            toast.error(`Failed to upload ${file.name}: ${errorMsg}`);
                            return null;
                          }
                        })
                      );

                      const successfulUploads = uploads.filter((url): url is string => url !== null);
                      if (successfulUploads.length > 0) {
                        setUploadedFiles([...uploadedFiles, ...successfulUploads]);
                        toast.success(`Uploaded ${successfulUploads.length} file(s)`);
                      }

                      e.target.value = "";
                    }}
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  type="button"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="flex-1 min-h-[60px] max-h-[200px]"
                  disabled={sendMessage.isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={sendMessage.isLoading || (!message.trim() && uploadedFiles.length === 0)}
                  size="icon"
                >
                  {sendMessage.isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-semibold mb-2">Welcome to AI Assistant</h2>
              <p className="text-muted-foreground mb-4">
                Start a new conversation to create listings, generate content, or modify your website
              </p>
              <Button onClick={() => createConversation.mutate({})}>
                <Plus className="w-4 h-4 mr-2" />
                Start New Conversation
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
