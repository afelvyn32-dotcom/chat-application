import React, { useContext, useState } from 'react';
import { ChatContext } from '../../context/ChatContext';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/chat.css';

const ChatInterface = () => {
  const { messages, loading, sendMessageStream, currentConversation } = useContext(ChatContext);
  const [streamingContent, setStreamingContent] = useState('');

  const handleSendMessage = async (content) => {
    setStreamingContent('');
    await sendMessageStream(content, currentConversation?._id, (chunk) => {
      setStreamingContent(prev => prev + chunk);
    });
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h2>{currentConversation?.title || 'New Chat'}</h2>
      </div>
      
      <MessageList messages={messages} streamingContent={streamingContent} />
      
      {loading && !streamingContent && <LoadingSpinner />}
      
      <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
    </div>
  );
};

export default ChatInterface;