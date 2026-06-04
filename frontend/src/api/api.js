import axios from 'axios';

export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

export const getImageUrl = (image) => {
  if (!image) {
    return '';
  }

  if (image.startsWith('data:') || image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }

  return `${API_ORIGIN}${image}`;
};

// Set default authorization header
export const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete axios.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
  }
};

// Initialize token from localStorage
if (localStorage.getItem('token')) {
  setAuthToken(localStorage.getItem('token'));
}

// Auth APIs
export const signup = (data) => axios.post(`${API_URL}/auth/signup`, data);
export const login = (data) => axios.post(`${API_URL}/auth/login`, data);
export const getCurrentUser = () => axios.get(`${API_URL}/auth/me`);

// Post APIs
export const createPost = (formData) => 
  axios.post(`${API_URL}/posts`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

export const getAllPosts = (page = 1) => 
  axios.get(`${API_URL}/posts?page=${page}`);

export const getPostById = (id) => 
  axios.get(`${API_URL}/posts/${id}`);

export const likePost = (id) => 
  axios.post(`${API_URL}/posts/${id}/like`);

export const addComment = (postId, text) => 
  axios.post(`${API_URL}/posts/${postId}/comment`, { text });

export const deleteComment = (postId, commentId) => 
  axios.delete(`${API_URL}/posts/${postId}/comment/${commentId}`);

export const deletePost = (id) => 
  axios.delete(`${API_URL}/posts/${id}`);
