import { useState, useEffect, useCallback } from 'react';
import chatService from '../services/chatService';
import { toast } from 'react-hot-toast';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadConversations = useCallback(async () => {
    try {
      const { conversations } = await chatService.getConversations();
      setChats(conversations);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  }, []);

  const loadConversation = useCallback(async (id) => {
    setIsLoading(true);
    try {
      const { conversation, messages } = await chatService.getConversation(id);
      setMessages(messages);
      setCurrentChatId(conversation._id);
    } catch (error) {
      toast.error('Failed to load conversation');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const sendMessage = useCallback(async (content, files = []) => {
    setIsLoading(true);
    try {
      const userMessage = { role: 'user', content, files, id: Date.now() };
      setMessages(prev => [...prev, userMessage]);

      const data = await chatService.sendMessage(content, currentChatId);
      
      const aiMessage = { role: 'assistant', content: data.assistantMessage.content, id: data.assistantMessage._id };
      setMessages(prev => [...prev, aiMessage]);
      
      if (!currentChatId) {
        setCurrentChatId(data.conversationId);
        await loadConversations();
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [currentChatId, loadConversations]);

  const deleteConversation = useCallback(async (id) => {
    try {
      await chatService.deleteConversation(id);
      await loadConversations();
      if (currentChatId === id) {
        setMessages([]);
        setCurrentChatId(null);
      }
      toast.success('Conversation deleted');
    } catch (error) {
      toast.error('Failed to delete conversation');
    }
  }, [currentChatId, loadConversations]);

  const createNewChat = useCallback(() => {
    setMessages([]);
    setCurrentChatId(null);
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  return {
    messages,
    chats,
    currentChatId,
    isLoading,
    sendMessage,
    loadConversations,
    loadConversation,
    deleteConversation,
    createNewChat,
  };
};