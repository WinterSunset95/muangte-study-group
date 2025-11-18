# StudyCollab - Features & Implementation

## Authentication System
- **Email/Password Auth**: Users can create accounts and login with email and password
- **Google OAuth**: One-click login with Google accounts
- **Guest/Anonymous Login**: Users can continue without creating an account
- **User Profiles**: Displays user name and avatar throughout the app

## Firestore Integration
- **Real-time Message Syncing**: Messages sync across all users in real-time using Firestore listeners
- **Message Persistence**: All messages are stored in Firestore database
- **Group-based Filtering**: Messages are filtered by study group
- **Ordered Messages**: Messages display in chronological order

## UI/UX Features
- **Multi-Screen Navigation**: Three screens (Auth, Home, Chat)
- **Modern Design**: Beautiful gradient backgrounds and smooth animations
- **Responsive Layout**: Fully responsive for desktop, tablet, and mobile
- **User Avatars**: Dynamic avatars based on user names
- **Message Differentiation**: Different styling for user messages vs. other users' messages
- **System Messages**: Join notifications and system alerts

## Study Groups
- Mathematics
- Science  
- History
- Literature
- Computer Science

## Technical Stack
- Firebase Authentication (Email, Google OAuth, Anonymous)
- Cloud Firestore Database
- Vanilla JavaScript (ES6 Modules)
- Responsive CSS with gradients and animations

## Database Schema
```
messages/
  ├── text (string)
  ├── sender (string) - user's display name
  ├── senderID (string) - user's UID
  ├── group (string) - study group name
  ├── timestamp (Timestamp) - server timestamp
  └── createdAt (Date) - creation date
```

## Usage Flow
1. User arrives and sees authentication screen
2. User logs in (email, Google, or guest)
3. User selects a study group to join
4. User enters chat and can send/receive messages in real-time
5. User can switch groups or logout from home screen
