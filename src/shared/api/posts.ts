import { apiClient, serverApiClient } from './client';
import type { Post, CreatePostRequest, UpdatePostRequest } from './types';

export const postsApi = {
  getAll: async (): Promise<Post[]> => {
    const client = typeof window === 'undefined' ? serverApiClient : apiClient;
    return client.get('posts').json<Post[]>();
  },

  getBySlug: async (slug: string): Promise<Post> => {
    const client = typeof window === 'undefined' ? serverApiClient : apiClient;
    return client.get(`posts/${slug}`).json<Post>();
  },

  create: async (data: CreatePostRequest): Promise<Post> => {
    return apiClient.post('posts', { json: data }).json<Post>();
  },

  update: async (id: number, data: UpdatePostRequest): Promise<Post> => {
    return apiClient.put(`posts/${id}`, { json: data }).json<Post>();
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`posts/${id}`);
  },
};
