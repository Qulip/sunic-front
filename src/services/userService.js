import api from './api';
import { API_ENDPOINTS } from '../constants/api';

export const userService = {
  login: async (loginData) => {
    const response = await api.post(API_ENDPOINTS.USER.LOGIN, loginData);
    return response.data;
  },

  register: async (registerData) => {
    const response = await api.post(API_ENDPOINTS.USER.REGISTER, registerData);
    return response.data;
  },

  joinWorkspace: async (joinData) => {
    const response = await api.post(API_ENDPOINTS.USER.JOIN_WORKSPACE, joinData);
    return response.data;
  },

  checkAdmin: async (userId) => {
    const response = await api.get(API_ENDPOINTS.USER.CHECK_ADMIN(userId));
    return response.data;
  },

  checkUser: async (userId) => {
    const response = await api.get(API_ENDPOINTS.USER.CHECK_USER(userId));
    return response.data;
  },
};