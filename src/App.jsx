import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Menu, 
  X,
  Trash2,
  Copy,
  Check,
  Bot,
  LogOut,
  Paperclip,
  XCircle,
  Sun,
  Moon,
  Plus,
  MessageSquare,
  Mic,
  MicOff,
  Image,
  FileText
} from 'lucide-react';
import api from './services/api';
import './App.css';

// Login Component
function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { data } = await api.post('/auth/login', { email: email.toLowerCase(), password });
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email, _id: data._id }));
        onLogin();
      } else {
        const { data } = await api.post('/auth/register', { name, email: email.toLowerCase(), password });
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email, _id: data._id }));
        onLogin();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Welcome back</h1>
          <p>Sign in to continue to Deep AI</p>
        </div>
        
        {error && <div className="login-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="login-input-group">
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="login-input-group">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="login-input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Please wait...' : (isLogin ? 'Sign in' : 'Create account')}
          </button>
        </form>
        
        <div className="login-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setIsLogin(!isLogin); setError(''); }}>
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Main Chat Component
function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [user, setUser] = useState(null);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [chats, setChats] = useState([]);
  
  // Voice input
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = React.useRef(null);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcriptText = event.results[0][0].transcript;
        setInput(transcriptText);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsListening(true);
    } else {
      alert('Speech recognition is not supported in this browser.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  // Load user and conversations
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const { data } = await api.get('/conversations');
      setChats(data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && uploadedFiles.length === 0) || isLoading) return;

    const userMessage = { 
      role: 'user', 
      content: input || 'Sent a file',
      files: [...uploadedFiles],
      id: Date.now(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    const currentFiles = [...uploadedFiles];
    setInput('');
    setUploadedFiles([]);
    setIsLoading(true);

    try {
      const { data } = await api.post('/chat/send', {
        message: currentInput || 'Sent a file',
        conversationId: currentChatId
      });

      const aiMessage = { 
        role: 'assistant', 
        content: data.assistantMessage.content,
        id: data.assistantMessage._id || Date.now() + 1,
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      if (!currentChatId) {
        setCurrentChatId(data.conversationId);
        await loadConversations();
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.',
        id: Date.now() + 1,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setCurrentChatId(null);
    setUploadedFiles([]);
  };

  const handleLoadChat = async (chat) => {
    try {
      const { data } = await api.get(`/conversations/${chat._id}`);
      setMessages(data.messages);
      setCurrentChatId(chat._id);
      setUploadedFiles([]);
    } catch (error) {
      console.error('Failed to load chat:', error);
    }
  };

  const handleDeleteChat = async (chatId, e) => {
    e.stopPropagation();
    try {
      await api.delete(`/conversations/${chatId}`);
      await loadConversations();
      if (currentChatId === chatId) {
        setMessages([]);
        setCurrentChatId(null);
      }
    } catch (error) {
      console.error('Failed to delete chat:', error);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file)
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
    setShowFileMenu(false);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };

  const handleCopyMessage = (content, id) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDeleteMessage = (id) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const formatDate = (dateStr) => {
    const today = new Date().toLocaleDateString();
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString();
    const chatDate = new Date(dateStr).toLocaleDateString();
    
    if (chatDate === today) return 'Today';
    if (chatDate === yesterday) return 'Yesterday';
    return 'Previous';
  };

  const groupedChats = chats.reduce((groups, chat) => {
    const group = formatDate(chat.createdAt);
    if (!groups[group]) groups[group] = [];
    groups[group].push(chat);
    return groups;
  }, {});

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Bot size={22} />
            <span>Deep AI</span>
          </div>
          <button className="close-sidebar" onClick={() => setIsSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <button className="new-chat-btn" onClick={handleNewChat}>
          <Plus size={16} />
          <span>New chat</span>
        </button>

        <div className="chat-history">
          {Object.entries(groupedChats).map(([date, dateChats]) => (
            <div key={date} className="history-group">
              <div className="group-date">{date}</div>
              {dateChats.map(chat => (
                <div 
                  key={chat._id} 
                  className={`history-item ${currentChatId === chat._id ? 'active' : ''}`}
                  onClick={() => handleLoadChat(chat)}
                >
                  <MessageSquare size={14} />
                  <span className="history-title">{chat.title}</span>
                  <button 
                    className="delete-chat-btn"
                    onClick={(e) => handleDeleteChat(chat._id, e)}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          ))}
          
          {chats.length === 0 && (
            <div className="empty-history">
              <p>No conversations yet</p>
              <p className="empty-sub">Start a new chat to begin</p>
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="user-details">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email || ''}</div>
            </div>
            <button className="logout-icon" onClick={handleLogout}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <button className="menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Menu size={18} />
          </button>
          
          <div className="header-title">
            <h2>Deep AI</h2>
          </div>

          <div className="header-actions">
            <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="welcome-center">
              <div className="welcome-content">
                <h1>What's on the agenda today?</h1>
                <button className="ask-card" onClick={handleNewChat}>
                  <Plus size={20} />
                  <span>Ask anything</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="messages-list">
              {messages.map((msg) => (
                <div key={msg.id} className={`message ${msg.role}`}>
                  <div className="message-avatar">
                    {msg.role === 'user' ? (
                      <div className="user-avatar-small">{user?.name?.charAt(0) || 'U'}</div>
                    ) : (
                      <Bot size={18} />
                    )}
                  </div>
                  <div className="message-wrapper">
                    {msg.files && msg.files.length > 0 && (
                      <div className="message-files">
                        {msg.files.map(file => (
                          <div key={file.id} className="file-tag">
                            {file.type?.startsWith('image/') ? '🖼️' : '📎'} {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="message-text">{msg.content}</div>
                    <div className="message-actions">
                      <button onClick={() => handleCopyMessage(msg.content, msg.id)}>
                        {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                        <span>Copy</span>
                      </button>
                      <button onClick={() => handleDeleteMessage(msg.id)}>
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="message assistant">
                  <div className="message-avatar">
                    <Bot size={18} />
                  </div>
                  <div className="message-wrapper">
                    <div className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="input-area">
          {uploadedFiles.length > 0 && (
            <div className="file-list">
              {uploadedFiles.map(file => (
                <div key={file.id} className="file-item">
                  {file.type?.startsWith('image/') ? '🖼️' : '📎'} {file.name}
                  <button onClick={() => removeFile(file.id)}>
                    <XCircle size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="input-wrapper">
            <button 
              className={`attach-btn ${showFileMenu ? 'active' : ''}`} 
              onClick={() => setShowFileMenu(!showFileMenu)}
            >
              <Paperclip size={18} />
            </button>
            
            {showFileMenu && (
              <div className="attach-popup">
                <label>
                  <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
                  <Image size={14} />
                  <span>Upload Image</span>
                </label>
                <label>
                  <input type="file" accept=".pdf,.txt,.doc,.docx,.md" onChange={handleFileUpload} hidden />
                  <FileText size={14} />
                  <span>Upload Document</span>
                </label>
              </div>
            )}
            
            <button 
              className={`voice-btn ${isListening ? 'listening' : ''}`}
              onClick={isListening ? stopListening : startListening}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Listening..." : "Type or speak your message..."}
            />
            
            <button 
              onClick={handleSend} 
              disabled={isLoading || (!input.trim() && uploadedFiles.length === 0)}
              className="send-btn"
            >
              <Send size={16} />
            </button>
          </div>
          
          {isListening && (
            <div className="listening-indicator">
              <div className="pulse-ring"></div>
              <span>Listening... Speak now</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('token') !== null;
  });

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return <ChatApp />;
}

export default App;