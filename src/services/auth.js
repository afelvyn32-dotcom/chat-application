import api from './api';

export const testBackendConnection = async () => {
  try {
    const response = await api.post('/auth/login', { 
      email: 'test@test.com', 
      password: 'test' 
    });
    console.log('Backend is reachable!');
    return true;
  } catch (error) {
    console.log('Backend not reachable:', error.message);
    return false;
  }
};

export const registerUser = async (name, email, password) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};