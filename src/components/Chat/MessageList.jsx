import React, { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import '../../styles/chat.css';

const MessageList = ({ messages, streamingContent }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  if (messages.length === 0 && !streamingContent) {
    return (
      <div className="messages-container empty">
        <div className="welcome-message">
          <h2>Welcome to AI Assistant</h2>
          <p>How can I help you today?</p>
        </div>
      </div>
    );
  }

  return (
    <div className="messages-container">
      {messages.map((message, index) => (
        <ChatMessage key={index} message={message} />
      ))}
      {streamingContent && (
        <ChatMessage 
          message={{ role: 'assistant', content: streamingContent }} 
          isStreaming={true}
        />
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;