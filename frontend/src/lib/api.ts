import axios from 'axios';
import type { Blog, Place, Food, Comment, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dongthap_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthApi = {
  login: (payload: { email: string; password: string }) =>
    api.post<User>('/auth/login', payload).then((res) => res.data),
  register: (payload: { name: string; email: string; password: string }) =>
    api.post<User>('/auth/register', payload).then((res) => res.data),
  profile: () => api.get<User>('/auth/profile').then((res) => res.data),
};

export const PlaceApi = {
  list: (params?: Record<string, string | undefined>) =>
    api.get<Place[]>('/places', { params }).then((res) => res.data),
  detail: (slug: string) =>
    api.get<Place>(`/places/slug/${slug}`).then((res) => res.data),
};

export const FoodApi = {
  list: (params?: Record<string, string | undefined>) =>
    api.get<Food[]>('/foods', { params }).then((res) => res.data),
  detail: (slug: string) =>
    api.get<Food>(`/foods/slug/${slug}`).then((res) => res.data),
};

export const BlogApi = {
  list: (params?: Record<string, string | undefined>) =>
    api.get<Blog[]>('/blogs', { params }).then((res) => res.data),
  detail: (slug: string) =>
    api.get<Blog>(`/blogs/slug/${slug}`).then((res) => res.data),
};

export const CommentApi = {
  list: (blogId: string) =>
    api.get<Comment[]>(`/comments/${blogId}`).then((res) => res.data),
  create: (blogId: string, content: string) =>
    api.post<Comment>(`/comments/${blogId}`, { content }).then((res) => res.data),
  remove: (id: string) => api.delete(`/comments/${id}`).then((res) => res.data),
};

export const FavoriteApi = {
  list: () => api.get<Blog[]>('/users/favorites').then((res) => res.data),
  add: (blogId: string) =>
    api.post(`/users/favorites/${blogId}`).then((res) => res.data),
  remove: (blogId: string) =>
    api.delete(`/users/favorites/${blogId}`).then((res) => res.data),
};

export const AdminApi = {
  // Auth
  login: (payload: { email: string; password: string }) =>
    api.post<User>('/auth/admin/login', payload).then((res) => res.data),
  
  // Dashboard
  getStats: () => api.get('/admin/dashboard/stats').then((res) => res.data),
  
  // Users
  getUsers: (params?: Record<string, string | undefined>) =>
    api.get<User[]>('/admin/users', { params }).then((res) => res.data),
  getUser: (id: string) => api.get<User>(`/admin/users/${id}`).then((res) => res.data),
  createUser: (data: Partial<User> & { password: string }) =>
    api.post<User>('/admin/users', data).then((res) => res.data),
  updateUser: (id: string, data: Partial<User>) =>
    api.put<User>(`/admin/users/${id}`, data).then((res) => res.data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`).then((res) => res.data),
  
  // Blogs
  getBlogs: (params?: Record<string, string | undefined>) =>
    api.get<Blog[]>('/admin/blogs', { params }).then((res) => res.data),
  getBlog: (id: string) => api.get<Blog>(`/admin/blogs/${id}`).then((res) => res.data),
  createBlog: (data: Partial<Blog>) =>
    api.post<Blog>('/admin/blogs', data).then((res) => res.data),
  updateBlog: (id: string, data: Partial<Blog>) =>
    api.put<Blog>(`/admin/blogs/${id}`, data).then((res) => res.data),
  deleteBlog: (id: string) => api.delete(`/admin/blogs/${id}`).then((res) => res.data),
  
  // Places
  getPlaces: (params?: Record<string, string | undefined>) =>
    api.get<Place[]>('/admin/places', { params }).then((res) => res.data),
  getPlace: (id: string) => api.get<Place>(`/admin/places/${id}`).then((res) => res.data),
  createPlace: (data: Partial<Place>) =>
    api.post<Place>('/admin/places', data).then((res) => res.data),
  updatePlace: (id: string, data: Partial<Place>) =>
    api.put<Place>(`/admin/places/${id}`, data).then((res) => res.data),
  deletePlace: (id: string) => api.delete(`/admin/places/${id}`).then((res) => res.data),
  
  // Foods
  getFoods: (params?: Record<string, string | undefined>) =>
    api.get<Food[]>('/admin/foods', { params }).then((res) => res.data),
  getFood: (id: string) => api.get<Food>(`/admin/foods/${id}`).then((res) => res.data),
  createFood: (data: Partial<Food>) =>
    api.post<Food>('/admin/foods', data).then((res) => res.data),
  updateFood: (id: string, data: Partial<Food>) =>
    api.put<Food>(`/admin/foods/${id}`, data).then((res) => res.data),
  deleteFood: (id: string) => api.delete(`/admin/foods/${id}`).then((res) => res.data),
};
