import React from 'react';
import '../../styles/chat.css';

const ChatMessage = ({ message, isStreaming }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`message-wrapper ${isUser ? 'user-message' : 'assistant-message'}`}>
      <div className="message-avatar">
        {isUser ? '👤' : '🤖'}
      </div>
      <div className="message-content">
        <div className="message-text">
          {message.content}
          {isStreaming && <span className="cursor-blink">▋</span>}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;