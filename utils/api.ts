import { projectId, publicAnonKey } from './supabase/info';

type ApiResponse<T> = {
  data?: T;
  error?: {
    message: string;
    code?: string | number;
  };
};

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-abd19537`;

export interface User {
  email: string;
  name: string;
  role: 'user' | 'admin';
  country: string;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  country: string;
  authorEmail?: string;
  authorName?: string;
  status: 'pending' | 'approved' | 'rejected';
  imageUrl?: string;
  videoUrl?: string;
  liveFeedUrl?: string;
  createdAt?: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
}

// Helper function to make API calls
async function apiCall<T = any>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<ApiResponse<T>> {
  const headers: HeadersInit = new Headers({
    'Content-Type': 'application/json',
    ...options.headers,
  });

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  } else {
    headers.set('Authorization', `Bearer ${publicAnonKey}`);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        error: {
          message: data.message || 'An error occurred',
          code: response.status,
        },
      };
    }

    return { data };
  } catch (error) {
    return {
      error: {
        message: error instanceof Error ? error.message : 'An unknown error occurred',
      },
    };
  }
}

// Authentication APIs
export async function signup(
  name: string,
  email: string,
  password: string,
  country: string
): Promise<{ user: User; verificationCode?: string; message: string }> {
  const { data, error } = await apiCall<{ user: User; verificationCode?: string; message: string }>('/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, country }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { 
    user: data.user, 
    verificationCode: data.verificationCode,
    message: data.message 
  };
}

export async function verifyEmail(
  email: string,
  code: string
): Promise<{ success: boolean; message: string }> {
  const { data, error } = await apiCall<{ success: boolean; message: string }>('/verify-email', {
    method: 'POST',
    body: JSON.stringify({ email, code }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { success: data.success, message: data.message };
}

export async function login(
  email: string,
  password: string,
  role?: 'user' | 'admin'
): Promise<{ user: User; accessToken: string }> {
  const { data, error } = await apiCall<{ user: User; accessToken: string }>('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { user: data.user, accessToken: data.accessToken };
}

export async function loginWithGoogle(
  idToken: string,
  name: string,
  email: string,
  country?: string
): Promise<{ user: User; accessToken: string }> {
  const { data, error } = await apiCall<{ user: User; accessToken: string }>('/login/google', {
    method: 'POST',
    body: JSON.stringify({ idToken, name, email, country }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { user: data.user, accessToken: data.accessToken };
}

export async function createAdmin(
  name: string,
  email: string,
  password: string,
  country: string,
  adminAccessCode: string
): Promise<{ admin: User & { adminLinkToken?: string }; adminAccessLink: string }> {
  const { data, error } = await apiCall<{ admin: User & { adminLinkToken?: string }; adminAccessLink: string }>('/admin/create', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, country, adminAccessCode }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { admin: data.admin, adminAccessLink: data.adminAccessLink };
}

export async function verifyAdminAccess(
  token: string,
  email: string
): Promise<{ valid: boolean }> {
  const { data, error } = await apiCall<{ valid: boolean }>('/admin/verify-access', {
    method: 'POST',
    body: JSON.stringify({ token, email }),
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { valid: data.valid };
}

// News APIs
export async function getNews(filters?: {
  country?: string;
  location?: string;
  status?: string;
}): Promise<{ news: NewsItem[] }> {
  const queryParams = new URLSearchParams();

  if (filters?.country) queryParams.append('country', filters.country);
  if (filters?.location) queryParams.append('location', filters.location);
  if (filters?.status) queryParams.append('status', filters.status);

  const queryString = queryParams.toString();
  const url = `/news${queryString ? `?${queryString}` : ''}`;

  const { data, error } = await apiCall<{ news: NewsItem[] }>(url);

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return { news: [] };
  }

  return data;
}

export async function submitNews(
  newsData: {
    title: string;
    description: string;
    category: string;
    location: string;
    imageUrl?: string;
    videoUrl?: string;
    liveFeedUrl?: string;
  },
  token: string
): Promise<{ news: NewsItem }> {
  const { data, error } = await apiCall<{ news: NewsItem }>('/news', {
    method: 'POST',
    body: JSON.stringify(newsData),
  }, token);

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { news: data.news };
}

export async function uploadFile(file: File, token: string): Promise<{ url: string; path: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const { data, error } = await apiCall<{ url: string; path: string }>('/upload', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { url: data.url, path: data.path };
}

export async function approveNews(newsId: string, token: string): Promise<{ news: NewsItem }> {
  const { data, error } = await apiCall<{ news: NewsItem }>(`/news/${newsId}/approve`, {
    method: 'PATCH',
  }, token);

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { news: data.news };
}

export async function rejectNews(newsId: string, token: string): Promise<{ news: NewsItem }> {
  const { data, error } = await apiCall<{ news: NewsItem }>(`/news/${newsId}/reject`, {
    method: 'PATCH',
  }, token);

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('No data received from server');
  }

  return { news: data.news };
}
