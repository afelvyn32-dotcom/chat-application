import React, { createContext, useState, useContext } from 'react';
import api from '../services/api';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadConversations = async () => {
    try {
      const { data } = await api.get('/conversations');
      setConversations(data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  };

  const loadConversation = async (conversationId) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/conversations/${conversationId}`);
      setCurrentConversation(data.conversation);
      setMessages(data.messages);
    } catch (error) {
      console.error('Failed to load conversation:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (content, conversationId = null) => {
    setLoading(true);
    try {
      const { data } = await api.post('/chat/send', { message: content, conversationId });
      
      if (data.conversationId && !conversationId) {
        await loadConversations();
      }
      
      if (currentConversation && currentConversation._id === data.conversationId) {
        setMessages(prev => [...prev, data.userMessage, data.assistantMessage]);
      } else if (!conversationId) {
        await loadConversation(data.conversationId);
      }
      
      return data;
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const sendMessageStream = async (content, conversationId = null, onChunk) => {
    const token = localStorage.getItem('token');
    
    const response = await fetch(`${import.meta.env.VITE_API_URL}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ message: content, conversationId }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = JSON.parse(line.slice(6));
          if (data.done) {
            await loadConversations();
            if (data.conversationId) {
              await loadConversation(data.conversationId);
            }
          } else if (data.content) {
            onChunk(data.content);
          }
        }
      }
    }
  };

  const deleteConversation = async (conversationId) => {
    try {
      await api.delete(`/conversations/${conversationId}`);
      setConversations(prev => prev.filter(c => c._id !== conversationId));
      if (currentConversation?._id === conversationId) {
        setCurrentConversation(null);
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to delete conversation:', error);
    }
  };

  const newConversation = () => {
    setCurrentConversation(null);
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{
      conversations,
      currentConversation,
      messages,
      loading,
      loadConversations,
      loadConversation,
      sendMessage,
      sendMessageStream,
      deleteConversation,
      newConversation,
    }}>
      {children}
    </ChatContext.Provider>
  );
};