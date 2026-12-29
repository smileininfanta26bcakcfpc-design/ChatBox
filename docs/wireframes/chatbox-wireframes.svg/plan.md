# Week 2 - ChatBox UI Plan
## 1. Project Overview
ChatBox is a messaging application designed for users to send and receive messages.

## 2. List of Pages
- Login Page
- Chat List Page
- Conversation Page

## 3. Wireframe Planning
- Login Page: Username, Password, Login and Sign Up.
- Chat List Page: Search bar, contact list and message preview.
- Conversation Page: Chat messages, timestamps, double ticks and message input.
## 4. Wireframe Design
- Tool: Figma
- Style: Low-fidelity wireframes
- Format: SVG
- Folder: docs/wireframes
## 5. User Flow
1. Open the Login Page.
2. Enter username and password.
3. Log in to view the Chat List.
4. Select a contact to open the Conversation Page.
5. Type and send a message.
## 6. Next Steps
- Build the ChatBox UI using React.
- Add login and chat functionality.
- Test the message sending feature.
## 7. Plan Review (/grill-me)

- What if the username or password is empty?
  Show a clear error message.
- What if the search finds no contacts?
  Show "No chats found."
- What if the message box is empty?
  Disable the Send button.
- What if the user goes back to the chat list?
  Keep the conversation history.
- How will the app work on small screens?
  Use a responsive layout with easy-to-tap buttons.

## 8. Scope
Build the three core screens first. Use mock login and
localStorage for chat history. Real-time messaging can
be added later.