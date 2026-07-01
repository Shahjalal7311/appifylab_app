export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  first_name: string;
  last_name?: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface Post {
  id: number;
  content: string;
  thumbnail: {
    url: string;
    thumbnail_url: string;
  } | null;
  visibility: number;
  user: {
    avatar: string | null;
    full_name: string;
    first_name: string;
    last_name: string;
  };
  likes_count: number;
  is_liked: boolean;
  created_at: string;
}

export interface PostsResponse {
  data: Post[];
}

export interface Comment {
  id: number;
  body: string;
  is_reply: boolean;
  parent_id: number | null;
  author: {
    id: number;
    first_name: string;
    last_name: string;
  };
  likes_count: number;
  is_liked: boolean;
  replies: Comment[];
  created_at: string;
}

export interface CommentsResponse {
  data: Comment[];
}

export interface AuthContextType {
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => Promise<void>;
}
