import api from './api';
import { API_ENDPOINTS } from '../constants/api';

export const communityService = {
  getAllCommunities: async () => {
    const response = await api.get(API_ENDPOINTS.COMMUNITY.GET_ALL);
    return response.data;
  },

  getCommunityById: async (id) => {
    const response = await api.get(API_ENDPOINTS.COMMUNITY.GET_BY_ID(id));
    return response.data;
  },

  createCommunity: async (communityData) => {
    const response = await api.post(API_ENDPOINTS.COMMUNITY.CREATE, communityData);
    return response.data;
  },

  updateCommunity: async (id, communityData) => {
    const response = await api.put(API_ENDPOINTS.COMMUNITY.UPDATE(id), communityData);
    return response.data;
  },

  deleteCommunity: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.COMMUNITY.DELETE(id), {
      params: { userId }
    });
    return response.data;
  },

  joinCommunity: async (id, memberData) => {
    const response = await api.post(API_ENDPOINTS.COMMUNITY.JOIN(id), memberData);
    return response.data;
  },

  leaveCommunity: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.COMMUNITY.LEAVE(id, userId));
    return response.data;
  },

  checkMembership: async (id, userId) => {
    const response = await api.get(API_ENDPOINTS.COMMUNITY.CHECK_MEMBERSHIP(id, userId));
    return response.data;
  },
};

export const postService = {
  getPostsByCommunity: async (communityId) => {
    const response = await api.get(API_ENDPOINTS.POST.GET_BY_COMMUNITY, {
      params: { communityId }
    });
    return response.data;
  },

  getPostById: async (id) => {
    const response = await api.get(API_ENDPOINTS.POST.GET_BY_ID(id));
    return response.data;
  },

  createPost: async (postData) => {
    const response = await api.post(API_ENDPOINTS.POST.CREATE, postData);
    return response.data;
  },

  updatePost: async (id, postData) => {
    const response = await api.put(API_ENDPOINTS.POST.UPDATE(id), postData);
    return response.data;
  },

  deletePost: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.POST.DELETE(id), {
      params: { userId }
    });
    return response.data;
  },

  getComments: async (postId) => {
    const response = await api.get(API_ENDPOINTS.POST.GET_COMMENTS(postId));
    return response.data;
  },

  createComment: async (postId, commentData) => {
    const response = await api.post(API_ENDPOINTS.POST.CREATE_COMMENT(postId), commentData);
    return response.data;
  },

  deleteComment: async (commentId, userId) => {
    const response = await api.delete(API_ENDPOINTS.POST.DELETE_COMMENT(commentId), {
      params: { userId }
    });
    return response.data;
  },
};