import api from './api';
import { validateEmail, validatePassword } from '../utils/validators';

class AuthService {
  async register(name, email, password) {
    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }
    if (!validateEmail(email)) {
      throw new Error('Invalid email format');
    }
    if (!validatePassword(password)) {
      throw new Error('Password must be at least 6 characters');
    }

    const { data } = await api.post('/auth/register', { name, email, password });
    this.setSession(data.token);
    return data;
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    const { data } = await api.post('/auth/login', { email, password });
    this.setSession(data.token);
    return data;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete api.defaults.headers.common['Authorization'];
  }

  setSession(token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
}

export default new AuthService();