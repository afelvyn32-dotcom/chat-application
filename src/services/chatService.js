import api from './api';

class ChatService {
  async sendMessage(message, conversationId = null) {
    const { data } = await api.post('/chat/send', { message, conversationId });
    return data;
  }

  async getConversations(page = 1, limit = 20) {
    const { data } = await api.get(`/conversations?page=${page}&limit=${limit}`);
    return data;
  }

  async getConversation(id) {
    const { data } = await api.get(`/conversations/${id}`);
    return data;
  }

  async deleteConversation(id) {
    await api.delete(`/conversations/${id}`);
  }

  async updateConversationTitle(id, title) {
    const { data } = await api.put(`/conversations/${id}`, { title });
    return data;
  }
}

export default new ChatService();