export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  description?: string;
  content: string;
  thumbnail?: string;
  category?: string;
  isPublished: boolean;
  publishedAt?: string;
  viewCount: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  authorId: number;
  author?: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface CreatePostRequest {
  title: string;
  slug: string;
  description?: string;
  content: string;
  thumbnail?: string;
  category?: string;
  isPublished?: boolean;
  tags?: string[];
}

export interface UpdatePostRequest {
  title?: string;
  slug?: string;
  description?: string;
  content?: string;
  thumbnail?: string;
  category?: string;
  isPublished?: boolean;
  tags?: string[];
}
