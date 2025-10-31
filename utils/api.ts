import { projectId, publicAnonKey } from './supabase/info';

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
async function apiCall(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<any> {
  const headers: HeadersInit = new Headers({
    'Content-Type': 'application/json',
    ...options.headers,
  });

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  } else {
    headers.set('Authorization', `Bearer ${publicAnonKey}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API request failed');
  }

  return data;
}

// Authentication APIs
export async function signup(
  name: string,
  email: string,
  password: string,
  country: string
): Promise<{ user: User; verificationCode?: string; message: string }> {
  const data = await apiCall('/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, country }),
  });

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
  const data = await apiCall('/verify-email', {
    method: 'POST',
    body: JSON.stringify({ email, code }),
  });

  return { success: data.success, message: data.message };
}

export async function login(
  email: string,
  password: string,
  role?: 'user' | 'admin'
): Promise<{ user: User; accessToken: string }> {
  const data = await apiCall('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role }),
  });

  return { user: data.user, accessToken: data.accessToken };
}

export async function loginWithGoogle(
  idToken: string,
  name: string,
  email: string,
  country?: string
): Promise<{ user: User; accessToken: string }> {
  const data = await apiCall('/login-google', {
    method: 'POST',
    body: JSON.stringify({ idToken, name, email, country }),
  });

  return { user: data.user, accessToken: data.accessToken };
}

export async function createAdmin(
  name: string,
  email: string,
  password: string,
  country: string,
  adminAccessCode: string
): Promise<{ admin: User & { adminLinkToken?: string }; adminAccessLink: string }> {
  const data = await apiCall('/create-admin', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, country, adminAccessCode }),
  });

  return { admin: data.admin, adminAccessLink: data.adminAccessLink };
}

export async function verifyAdminAccess(
  token: string,
  email: string
): Promise<{ valid: boolean }> {
  const data = await apiCall('/verify-admin-access', {
    method: 'POST',
    body: JSON.stringify({ token, email }),
  });

  return { valid: data.valid };
}

// News APIs
export async function getNews(filters?: {
  country?: string;
  location?: string;
  status?: string;
}): Promise<{ news: NewsItem[] }> {
  const params = new URLSearchParams();
  if (filters?.country) params.append('country', filters.country);
  if (filters?.location) params.append('location', filters.location);
  if (filters?.status) params.append('status', filters.status);

  const queryString = params.toString();
  const endpoint = `/news${queryString ? `?${queryString}` : ''}`;

  return await apiCall(endpoint, { method: 'GET' });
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
  const data = await apiCall(
    '/news',
    {
      method: 'POST',
      body: JSON.stringify(newsData),
    },
    token
  );

  return { news: data.news };
}

export async function uploadFile(file: File, token: string): Promise<{ url: string; path: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Upload failed');
  }

  return { url: data.url, path: data.path };
}

export async function approveNews(newsId: string, token: string): Promise<{ news: NewsItem }> {
  const data = await apiCall(
    `/news/${newsId}/approve`,
    {
      method: 'PATCH',
    },
    token
  );

  return { news: data.news };
}

export async function rejectNews(newsId: string, token: string): Promise<{ news: NewsItem }> {
  const data = await apiCall(
    `/news/${newsId}/reject`,
    {
      method: 'PATCH',
    },
    token
  );

  return { news: data.news };
}
