import api from './api';
import { API_ENDPOINTS } from '../constants/api';

export const contentService = {
  getAllContents: async () => {
    const response = await api.get(API_ENDPOINTS.CONTENT.GET_ALL);
    return response.data;
  },

  getContentById: async (id) => {
    const response = await api.get(API_ENDPOINTS.CONTENT.GET_BY_ID(id));
    return response.data;
  },

  createContent: async (contentData) => {
    const response = await api.post(API_ENDPOINTS.CONTENT.CREATE, contentData);
    return response.data;
  },

  updateContent: async (id, contentData) => {
    const response = await api.put(API_ENDPOINTS.CONTENT.UPDATE(id), contentData);
    return response.data;
  },

  deleteContent: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.CONTENT.DELETE(id), {
      params: { userId }
    });
    return response.data;
  },
};

export const lectureService = {
  getAllLectures: async () => {
    const response = await api.get(API_ENDPOINTS.LECTURE.GET_ALL);
    return response.data;
  },

  getLectureById: async (id) => {
    const response = await api.get(API_ENDPOINTS.LECTURE.GET_BY_ID(id));
    return response.data;
  },

  createLecture: async (lectureData) => {
    const response = await api.post(API_ENDPOINTS.LECTURE.CREATE, lectureData);
    return response.data;
  },

  updateLecture: async (id, lectureData) => {
    const response = await api.put(API_ENDPOINTS.LECTURE.UPDATE(id), lectureData);
    return response.data;
  },

  deleteLecture: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.LECTURE.DELETE(id), {
      params: { userId }
    });
    return response.data;
  },

  searchLectures: async (searchParams) => {
    const response = await api.post(API_ENDPOINTS.LECTURE.SEARCH, searchParams);
    return response.data;
  },
};

export const categoryService = {
  getAllCategories: async () => {
    const response = await api.get(API_ENDPOINTS.CATEGORY.GET_ALL);
    return response.data;
  },

  getCategoryById: async (id) => {
    const response = await api.get(API_ENDPOINTS.CATEGORY.GET_BY_ID(id));
    return response.data;
  },

  createCategory: async (categoryData) => {
    const response = await api.post(API_ENDPOINTS.CATEGORY.CREATE, categoryData);
    return response.data;
  },

  updateCategory: async (id, categoryData) => {
    const response = await api.put(API_ENDPOINTS.CATEGORY.UPDATE(id), categoryData);
    return response.data;
  },

  deleteCategory: async (id, userId) => {
    const response = await api.delete(API_ENDPOINTS.CATEGORY.DELETE(id), {
      params: { userId }
    });
    return response.data;
  },
};

export const studentService = {
  createLectureStudent: async (studentData) => {
    const response = await api.post(API_ENDPOINTS.STUDENT.CREATE_LECTURE_STUDENT, studentData);
    return response.data;
  },

  searchLectureStudents: async (searchParams) => {
    const response = await api.post(API_ENDPOINTS.STUDENT.SEARCH_LECTURE_STUDENTS, searchParams);
    return response.data;
  },

  getLectureStudent: async (id) => {
    const response = await api.get(API_ENDPOINTS.STUDENT.GET_LECTURE_STUDENT(id));
    return response.data;
  },

  updateContentStudent: async (studentData) => {
    const response = await api.put(API_ENDPOINTS.STUDENT.UPDATE_CONTENT_STUDENT, studentData);
    return response.data;
  },
};