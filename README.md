# Frontend - ChatGPT Application

React application built with Vite for the ChatGPT-like application.

## Structure

```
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
```

## Setup

```bash
npm install
npm run dev  # Start Vite dev server on http://localhost:5173
```

## Environment Variables

See `.env.example` for all required variables.

Key variables:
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
