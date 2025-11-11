# Property Showcase TODO

## Admin AI Chat - Build from Scratch
- [x] Create database schema (conversations and messages tables)
- [x] Create compliance knowledge base
- [x] Build backend chat router with tRPC procedures
- [x] Create AdminAIChat page with proper layout (no footer)
- [x] Add auto-scroll functionality
- [x] Add conversation rename/delete features
- [x] Add file upload with validation
- [x] Test all features
- [x] Fix file picker not opening when clicking upload button
- [x] Fix sidebar text visibility (transparent text)
- [x] Fix large file upload (base64 encoding causes stack overflow)
- [x] Fix AI to process uploaded images (pass as image_url content to LLM)
- [x] Save checkpoint

## AI Training Updates
- [x] Remove legal disclaimers from listing ads (disclaimers handled separately)
- [x] Clarify security deposit disclosure (just state amount, not "maximum 1 month")
- [x] Add online search capability for walk scores and transit distances
- [x] Test search functionality (Manus search API not available - 404 error)
- [x] Save checkpoint

## Integrate Milton's ChatGPT Memory
- [x] Extract key information from memory file
- [x] Add Milton's profile and contact info to AI knowledge
- [x] Add style preferences (no em dashes, professional tone)
- [x] Add compliance anchors (Article 12-A, FARE Act, etc.)
- [x] Add current listings and property notes
- [x] Test AI responses with personalized knowledge
- [x] Save checkpoint

## Fix Chat LLM Error
- [x] Debug LLM API call to find why it returns undefined
- [x] Check if invokeLLM is properly configured
- [x] Test with simple message to isolate issue
- [x] Fix the error and verify chat works (added error handling for tool calling)
- [x] Save checkpoint

## Known Issues
- [ ] Manus search API returns 404 - need to enable or use alternative search solution
