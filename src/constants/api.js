export const API_BASE_URL = 'http://localhost:8080';

export const API_ENDPOINTS = {
  // User API
  USER: {
    LOGIN: '/user/',
    REGISTER: '/user/register',
    JOIN_WORKSPACE: '/user/join',
    CHECK_ADMIN: (id) => `/userClient/checkAdmin/${id}`,
    CHECK_USER: (id) => `/userClient/check/${id}`,
  },

  // Content API
  CONTENT: {
    GET_ALL: '/api/v1/contents',
    GET_BY_ID: (id) => `/api/v1/contents/${id}`,
    CREATE: '/api/v1/contents',
    UPDATE: (id) => `/api/v1/contents/${id}`,
    DELETE: (id) => `/api/v1/contents/${id}`,
  },

  // Lecture API
  LECTURE: {
    GET_ALL: '/api/v1/lectures/',
    GET_BY_ID: (id) => `/api/v1/lectures/${id}`,
    CREATE: '/api/v1/lectures/',
    UPDATE: (id) => `/api/v1/lectures/${id}`,
    DELETE: (id) => `/api/v1/lectures/${id}`,
    SEARCH: '/api/v1/lectures/search',
  },

  // Category API
  CATEGORY: {
    GET_ALL: '/api/v1/categories',
    GET_BY_ID: (id) => `/api/v1/categories/${id}`,
    CREATE: '/api/v1/categories',
    UPDATE: (id) => `/api/v1/categories/${id}`,
    DELETE: (id) => `/api/v1/categories/${id}`,
  },

  // Community API
  COMMUNITY: {
    GET_ALL: '/api/v1/communities',
    GET_BY_ID: (id) => `/api/v1/communities/${id}`,
    CREATE: '/api/v1/communities',
    UPDATE: (id) => `/api/v1/communities/${id}`,
    DELETE: (id) => `/api/v1/communities/${id}`,
    JOIN: (id) => `/api/v1/communities/${id}/members`,
    LEAVE: (id, userId) => `/api/v1/communities/${id}/members/${userId}`,
    CHECK_MEMBERSHIP: (id, userId) => `/api/v1/communities/${id}/members/${userId}/check`,
  },

  // Post API
  POST: {
    GET_BY_COMMUNITY: '/api/v1/posts',
    GET_BY_ID: (id) => `/api/v1/posts/${id}`,
    CREATE: '/api/v1/posts',
    UPDATE: (id) => `/api/v1/posts/${id}`,
    DELETE: (id) => `/api/v1/posts/${id}`,
    GET_COMMENTS: (id) => `/api/v1/posts/${id}/comments`,
    CREATE_COMMENT: (id) => `/api/v1/posts/${id}/comments`,
    DELETE_COMMENT: (commentId) => `/api/v1/posts/comments/${commentId}`,
  },

  // Student API
  STUDENT: {
    CREATE_LECTURE_STUDENT: '/api/v1/students/lecture-students',
    SEARCH_LECTURE_STUDENTS: '/api/v1/students/lecture-students/search',
    GET_LECTURE_STUDENT: (id) => `/api/v1/students/lecture-students/${id}`,
    UPDATE_CONTENT_STUDENT: '/api/v1/students/content-students',
  },
};

export const USER_ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
};

export const CONTENT_TYPES = {
  VIDEO: 'VIDEO',
  DOCUMENT: 'DOCUMENT',
  IMAGE: 'IMAGE',
  AUDIO: 'AUDIO',
  OTHER: 'OTHER',
};

export const COMMUNITY_TYPES = {
  OPEN: 'OPEN',
  CLOSE: 'CLOSE',
  SECRET: 'SECRET',
};

export const POST_TYPES = {
  POST: 'POST',
  NOTIFICATION: 'NOTIFICATION',
};

export const LEARNING_TYPES = {
  ONLINE: 'Online',
  OFFLINE: 'Offline',
  HYBRID: 'Hybrid',
};

export const DIFFICULTY_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
};