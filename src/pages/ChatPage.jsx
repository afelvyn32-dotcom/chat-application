import React from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import ChatInterface from '../components/Chat/ChatInterface';
import '../styles/chat.css';

const ChatPage = () => {
  return (
    <div className="chat-page">
      <Sidebar />
      <ChatInterface />
    </div>
  );
};

export default ChatPage;