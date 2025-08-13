import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Conversation, Message, ChatState } from '@/types/chat';

const STORAGE_KEY = 'gemini-chat-store';

export const useChatStore = () => {
  const [state, setState] = useState<ChatState>({
    conversations: [],
    currentConversationId: null,
    isLoading: false,
    error: null,
    apiKey: null,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setState(prev => ({
          ...prev,
          conversations: parsed.conversations?.map((conv: any) => ({
            ...conv,
            createdAt: new Date(conv.createdAt),
            updatedAt: new Date(conv.updatedAt),
            messages: conv.messages?.map((msg: any) => ({
              ...msg,
              timestamp: new Date(msg.timestamp),
            })) || []
          })) || [],
          apiKey: parsed.apiKey || null,
        }));
      } catch (error) {
        console.error('Failed to load chat store from localStorage:', error);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      conversations: state.conversations,
      apiKey: state.apiKey,
    }));
  }, [state.conversations, state.apiKey]);

  const setApiKey = (apiKey: string) => {
    setState(prev => ({ ...prev, apiKey }));
  };

  const createNewConversation = (title: string = 'New Chat'): string => {
    const newConversation: Conversation = {
      id: uuidv4(),
      title,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setState(prev => ({
      ...prev,
      conversations: [newConversation, ...prev.conversations],
      currentConversationId: newConversation.id,
    }));

    return newConversation.id;
  };

  const addMessage = (conversationId: string, message: Message) => {
    setState(prev => ({
      ...prev,
      conversations: prev.conversations.map(conv =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, message],
              updatedAt: new Date(),
              title: conv.messages.length === 0 && message.role === 'user' 
                ? message.content.slice(0, 50) + (message.content.length > 50 ? '...' : '')
                : conv.title
            }
          : conv
      ),
    }));
  };

  const updateMessage = (conversationId: string, messageId: string, content: string) => {
    setState(prev => ({
      ...prev,
      conversations: prev.conversations.map(conv =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: conv.messages.map(msg =>
                msg.id === messageId ? { ...msg, content } : msg
              ),
              updatedAt: new Date(),
            }
          : conv
      ),
    }));
  };

  const deleteConversation = (conversationId: string) => {
    setState(prev => ({
      ...prev,
      conversations: prev.conversations.filter(conv => conv.id !== conversationId),
      currentConversationId: prev.currentConversationId === conversationId 
        ? null 
        : prev.currentConversationId,
    }));
  };

  const setCurrentConversation = (conversationId: string | null) => {
    setState(prev => ({ ...prev, currentConversationId: conversationId }));
  };

  const setLoading = (isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  };

  const setError = (error: string | null) => {
    setState(prev => ({ ...prev, error }));
  };

  const getCurrentConversation = (): Conversation | null => {
    if (!state.currentConversationId) return null;
    return state.conversations.find(conv => conv.id === state.currentConversationId) || null;
  };

  return {
    ...state,
    setApiKey,
    createNewConversation,
    addMessage,
    updateMessage,
    deleteConversation,
    setCurrentConversation,
    setLoading,
    setError,
    getCurrentConversation,
  };
};