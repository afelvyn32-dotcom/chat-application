<<<<<<< HEAD
# Frontend - ChatGPT Application

React application built with Vite for the ChatGPT-like application.
=======
# Backend - ChatGPT Application

Express.js server for the ChatGPT-like application with MongoDB integration.
>>>>>>> fb08db3 (backend)

## Structure

```
<<<<<<< HEAD
frontend/src/
├── components/
│   ├── Auth/              # Login/Register components
│   ├── Chat/              # Chat interface components
│   ├── Sidebar/           # Conversation sidebar
│   ├── Layout/            # Layout components
│   └── Common/            # Reusable UI components
├── pages/                 # Page-level components (to be implemented)
├── context/
│   └── AuthContext.jsx    # Authentication context
├── services/
│   └── api.js             # Axios API client
├── hooks/                 # Custom React hooks (to be implemented)
├── styles/                # Additional CSS files
├── utils/
│   └── helpers.js         # Utility functions
├── App.jsx                # Main App component
├── App.css                # App styles
├── main.jsx               # React entry point
└── index.css              # Global styles
=======
backend/src/
├── config/
│   └── db.js              # MongoDB connection configuration
├── controllers/           # Request handlers (to be implemented)
├── middleware/
│   └── auth.js            # JWT authentication middleware
├── models/
│   ├── User.js            # User schema with password hashing
│   └── Conversation.js    # Conversation and messages schema
├── routes/
│   ├── authRoutes.js      # Authentication endpoints
│   └── chatRoutes.js      # Chat endpoints
├── utils/
│   ├── helpers.js         # Utility functions
│   └── openaiClient.js    # OpenAI API client
└── server.js              # Express server entry point
>>>>>>> fb08db3 (backend)
```

## Setup

```bash
npm install
<<<<<<< HEAD
npm run dev  # Start Vite dev server on http://localhost:5173
=======
npm run dev  # Start with nodemon for development
>>>>>>> fb08db3 (backend)
```

## Environment Variables

See `.env.example` for all required variables.

Key variables:
<<<<<<< HEAD
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)
- `VITE_ENV` - Environment (development/production)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Color Scheme

The application uses a dark theme with custom CSS variables:

```css
--primary-color: #10a37f      /* Teal/Green */
--text-primary: #ffffff       /* White */
--text-secondary: #d1d5db     /* Light Gray */
--bg-primary: #1a1a1a         /* Very Dark */
--bg-secondary: #212121       /* Dark */
--bg-tertiary: #2d2d2d        /* Medium Dark */
--border-color: #404040       /* Dark Gray */
```

## API Integration

The `api.js` service provides authenticated API calls:

```javascript
import { authService, chatService } from './services/api'

// Authentication
authService.register(name, email, password)
authService.login(email, password)
authService.getMe()

// Chat
chatService.getConversations()
chatService.sendMessage(conversationId, message)
chatService.deleteConversation(conversationId)
```

## State Management

Authentication state is managed with React Context (`AuthContext`):

```javascript
import { useAuth } from './context/AuthContext'

const MyComponent = () => {
  const { user, isAuthenticated, login, logout } = useAuth()
  // Use auth state and methods
}
```

## Key Features to Implement

- [ ] Login/Register pages and components
- [ ] Chat interface with message display
- [ ] Conversation sidebar with list
- [ ] Message input and sending
- [ ] Real-time message updates
- [ ] Conversation management
- [ ] User profile page
- [ ] Responsive design
- [ ] Message search functionality
- [ ] Export conversations

## Dependencies

- **react** - UI library
- **react-dom** - DOM rendering
- **axios** - HTTP client
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React plugin for Vite

## Styling Notes

- All styling is done with pure CSS
- No CSS framework (Tailwind, Bootstrap, etc.)
- Mobile-first responsive design
- Dark theme by default
- Custom CSS variables for theming

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
=======
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT signing
- `OPENAI_API_KEY` - OpenAI API key

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Chat
- `GET /api/chat/conversations` - Get user conversations (protected)
- `POST /api/chat/send` - Send message (protected)
- `DELETE /api/chat/conversations/:id` - Delete conversation (protected)

## Implementation TODO

- [ ] Implement user registration with validation
- [ ] Implement user login with JWT token
- [ ] Implement conversation creation
- [ ] Implement message sending and AI response
- [ ] Add request validation
- [ ] Add error handling and logging
- [ ] Add unit tests
- [ ] Add API documentation

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT tokens
- **dotenv** - Environment variables
- **cors** - CORS middleware
- **openai** - OpenAI API
- **express-async-handler** - Async error handling
- **nodemon** - Dev auto-reload

## Security Notes

- Passwords are hashed with bcryptjs (10 rounds)
- JWT tokens are used for authentication
- Protected routes require valid JWT token
- CORS is configured for frontend origin
- Input validation should be added (express-validator)
>>>>>>> fb08db3 (backend)
