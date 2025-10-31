import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.use('*', logger(console.log));

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Initialize storage bucket
async function initializeStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketName = 'make-abd19537-media';
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, {
        public: false,
        fileSizeLimit: 52428800, // 50MB
      });
      console.log('Storage bucket created successfully');
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

// Initialize on startup
initializeStorage();

// Utility function to verify auth token
async function verifyUser(token: string | null) {
  if (!token) {
    return { user: null, error: 'No token provided' };
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(token);
  
  if (error || !user) {
    return { user: null, error: 'Invalid or expired token' };
  }
  
  return { user, error: null };
}

// ==================== AUTH ROUTES ====================

// Generate random 6-digit verification code
function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Sign up new user
app.post('/make-server-abd19537/signup', async (c) => {
  try {
    const { name, email, password, country } = await c.req.json();
    
    if (!name || !email || !password || !country) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    // Generate verification code
    const verificationCode = generateVerificationCode();
    
    // Create user with Supabase Auth (not confirmed yet)
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: false, // Require email verification
      user_metadata: {
        name,
        role: 'user',
        country,
        verified: false,
      },
    });
    
    if (error) {
      console.error('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    // Store verification code temporarily (expires in 10 minutes)
    await kv.set(`verification:${email}`, {
      code: verificationCode,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    });
    
    // Store user data in KV store (unverified)
    await kv.set(`user:${email}`, {
      id: data.user.id,
      name,
      email,
      role: 'user',
      country,
      verified: false,
      createdAt: new Date().toISOString(),
    });
    
    // Note: In production, send verification code via email service
    // For now, we'll return it in the response for testing
    console.log(`Verification code for ${email}: ${verificationCode}`);
    
    return c.json({
      success: true,
      message: 'Verification code sent to your email',
      verificationCode, // Remove this in production
      user: {
        email,
        name,
        role: 'user',
        country,
        verified: false,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Verify email with code
app.post('/make-server-abd19537/verify-email', async (c) => {
  try {
    const { email, code } = await c.req.json();
    
    if (!email || !code) {
      return c.json({ error: 'Email and code required' }, 400);
    }
    
    // Get verification code from KV store
    const verification = await kv.get(`verification:${email}`);
    
    if (!verification) {
      return c.json({ error: 'Verification code expired or invalid' }, 400);
    }
    
    // Check if code matches and hasn't expired
    if (verification.code !== code) {
      return c.json({ error: 'Invalid verification code' }, 400);
    }
    
    if (new Date() > new Date(verification.expiresAt)) {
      await kv.del(`verification:${email}`);
      return c.json({ error: 'Verification code expired' }, 400);
    }
    
    // Get user data
    const userData = await kv.get(`user:${email}`);
    
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    // Update user as verified
    userData.verified = true;
    await kv.set(`user:${email}`, userData);
    
    // Confirm email in Supabase Auth
    await supabase.auth.admin.updateUserById(userData.id, {
      email_confirm: true,
      user_metadata: {
        ...userData,
        verified: true,
      },
    });
    
    // Delete verification code
    await kv.del(`verification:${email}`);
    
    return c.json({
      success: true,
      message: 'Email verified successfully',
    });
  } catch (error) {
    console.error('Verification error:', error);
    return c.json({ error: 'Failed to verify email' }, 500);
  }
});

// Login
app.post('/make-server-abd19537/login', async (c) => {
  try {
    const { email, password, role } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: 'Email and password required' }, 400);
    }
    
    // Authenticate with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      console.error('Login error:', error);
      return c.json({ error: 'Invalid credentials' }, 401);
    }
    
    // Get user data from KV store
    const userData = await kv.get(`user:${email}`);
    
    if (!userData) {
      return c.json({ error: 'User data not found' }, 404);
    }
    
    // Check if email is verified for regular users
    if (userData.role === 'user' && !userData.verified) {
      return c.json({ error: 'Please verify your email before logging in', verified: false }, 401);
    }
    
    // Verify role matches if provided
    if (role && userData.role !== role) {
      return c.json({ error: 'Invalid credentials for this role' }, 401);
    }
    
    return c.json({
      success: true,
      accessToken: data.session.access_token,
      user: {
        email: userData.email,
        name: userData.name,
        role: userData.role,
        country: userData.country,
        verified: userData.verified,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// Login with Google OAuth
app.post('/make-server-abd19537/login-google', async (c) => {
  try {
    const { idToken, name, email, country } = await c.req.json();
    
    if (!email) {
      return c.json({ error: 'Email required from Google account' }, 400);
    }
    
    // Check if user already exists
    let userData = await kv.get(`user:${email}`);
    
    if (!userData) {
      // Create new user with Google OAuth
      const { data, error } = await supabase.auth.admin.createUser({
        email,
        email_confirm: true, // Google emails are pre-verified
        user_metadata: {
          name: name || email.split('@')[0],
          role: 'user',
          country: country || 'US',
          verified: true,
          provider: 'google',
        },
      });
      
      if (error) {
        console.error('Google signup error:', error);
        return c.json({ error: error.message }, 400);
      }
      
      // Store user data
      userData = {
        id: data.user.id,
        name: name || email.split('@')[0],
        email,
        role: 'user',
        country: country || 'US',
        verified: true,
        provider: 'google',
        createdAt: new Date().toISOString(),
      };
      
      await kv.set(`user:${email}`, userData);
    }
    
    // Sign in with Google
    const { data: authData, error: authError } = await supabase.auth.signInWithIdToken({
      provider: 'google',
      token: idToken,
    });
    
    if (authError) {
      console.error('Google auth error:', authError);
      return c.json({ error: 'Google authentication failed' }, 401);
    }
    
    return c.json({
      success: true,
      accessToken: authData.session.access_token,
      user: {
        email: userData.email,
        name: userData.name,
        role: userData.role,
        country: userData.country,
        verified: true,
      },
    });
  } catch (error) {
    console.error('Google login error:', error);
    return c.json({ error: 'Google login failed' }, 500);
  }
});

// Create admin user with secret access code
app.post('/make-server-abd19537/create-admin', async (c) => {
  try {
    const { name, email, password, country, adminAccessCode } = await c.req.json();
    
    if (!name || !email || !password || !country || !adminAccessCode) {
      return c.json({ error: 'Missing required fields including admin access code' }, 400);
    }
    
    // Verify admin access code (hardcoded for security)
    const ADMIN_SECRET_CODE = 'ADMIN-NEWS-2025-SECURE';
    
    if (adminAccessCode !== ADMIN_SECRET_CODE) {
      return c.json({ error: 'Invalid admin access code' }, 403);
    }
    
    // Create admin user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        name,
        role: 'admin',
        country,
        verified: true,
      },
    });
    
    if (error) {
      console.error('Admin creation error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    // Generate unique admin access link
    const adminLinkToken = `admin-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Store admin data in KV store
    await kv.set(`user:${email}`, {
      id: data.user.id,
      name,
      email,
      role: 'admin',
      country,
      verified: true,
      adminLinkToken,
      createdAt: new Date().toISOString(),
    });
    
    return c.json({
      success: true,
      admin: {
        email,
        name,
        role: 'admin',
        country,
        adminLinkToken,
      },
      adminAccessLink: `/admin?token=${adminLinkToken}`,
    });
  } catch (error) {
    console.error('Admin creation error:', error);
    return c.json({ error: 'Failed to create admin' }, 500);
  }
});

// Verify admin access token
app.post('/make-server-abd19537/verify-admin-access', async (c) => {
  try {
    const { token, email } = await c.req.json();
    
    if (!token || !email) {
      return c.json({ error: 'Token and email required' }, 400);
    }
    
    // Get user data
    const userData = await kv.get(`user:${email}`);
    
    if (!userData || userData.role !== 'admin') {
      return c.json({ error: 'Not an admin account' }, 403);
    }
    
    if (userData.adminLinkToken !== token) {
      return c.json({ error: 'Invalid admin access token' }, 403);
    }
    
    return c.json({
      success: true,
      valid: true,
    });
  } catch (error) {
    console.error('Admin verification error:', error);
    return c.json({ error: 'Verification failed' }, 500);
  }
});

// ==================== NEWS ROUTES ====================

// Get news articles
app.get('/make-server-abd19537/news', async (c) => {
  try {
    const country = c.req.query('country');
    const location = c.req.query('location');
    const status = c.req.query('status') || 'approved';
    
    // Get all news from KV store
    const newsItems = await kv.getByPrefix('news:');
    
    // Filter by criteria
    let filteredNews = newsItems.filter((item: any) => {
      if (country && item.country !== country) return false;
      if (location && item.location !== location) return false;
      if (status && item.status !== status) return false;
      return true;
    });
    
    // Sort by date (most recent first)
    filteredNews.sort((a: any, b: any) => {
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
    
    // Get signed URLs for media if they exist
    for (const news of filteredNews) {
      if (news.imageUrl && news.imageUrl.startsWith('storage:')) {
        const path = news.imageUrl.replace('storage:', '');
        const { data } = await supabase.storage
          .from('make-abd19537-media')
          .createSignedUrl(path, 3600);
        if (data) {
          news.imageUrl = data.signedUrl;
        }
      }
      if (news.videoUrl && news.videoUrl.startsWith('storage:')) {
        const path = news.videoUrl.replace('storage:', '');
        const { data } = await supabase.storage
          .from('make-abd19537-media')
          .createSignedUrl(path, 3600);
        if (data) {
          news.videoUrl = data.signedUrl;
        }
      }
    }
    
    return c.json({ news: filteredNews });
  } catch (error) {
    console.error('Error fetching news:', error);
    return c.json({ error: 'Failed to fetch news' }, 500);
  }
});

// Submit news (requires authentication)
app.post('/make-server-abd19537/news', async (c) => {
  try {
    const token = c.req.header('Authorization')?.split(' ')[1];
    const { user, error: authError } = await verifyUser(token || null);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    // Get user data
    const userData = await kv.get(`user:${user.email}`);
    if (!userData) {
      return c.json({ error: 'User not found' }, 404);
    }
    
    const body = await c.req.json();
    const { title, description, category, location, imageUrl, videoUrl, liveFeedUrl } = body;
    
    if (!title || !description || !category || !location) {
      return c.json({ error: 'Missing required fields' }, 400);
    }
    
    // Create news item
    const newsId = `news:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newsItem = {
      id: newsId,
      title,
      description,
      category,
      location,
      country: userData.country,
      authorEmail: user.email,
      authorName: userData.name,
      status: 'pending',
      imageUrl: imageUrl || '',
      videoUrl: videoUrl || '',
      liveFeedUrl: liveFeedUrl || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(newsId, newsItem);
    
    return c.json({
      success: true,
      news: newsItem,
    });
  } catch (error) {
    console.error('Error submitting news:', error);
    return c.json({ error: 'Failed to submit news' }, 500);
  }
});

// Upload media file
app.post('/make-server-abd19537/upload', async (c) => {
  try {
    const token = c.req.header('Authorization')?.split(' ')[1];
    const { user, error: authError } = await verifyUser(token || null);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }
    
    // Generate unique filename
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substr(2, 9);
    const extension = file.name.split('.').pop();
    const fileName = `${timestamp}-${randomStr}.${extension}`;
    const filePath = `${user.id}/${fileName}`;
    
    // Upload to Supabase Storage
    const arrayBuffer = await file.arrayBuffer();
    const { data, error } = await supabase.storage
      .from('make-abd19537-media')
      .upload(filePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });
    
    if (error) {
      console.error('Upload error:', error);
      return c.json({ error: 'Failed to upload file' }, 500);
    }
    
    // Return storage path (will be converted to signed URL when fetched)
    return c.json({
      success: true,
      url: `storage:${filePath}`,
      path: filePath,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return c.json({ error: 'Failed to upload file' }, 500);
  }
});

// Approve news (admin only)
app.patch('/make-server-abd19537/news/:id/approve', async (c) => {
  try {
    const token = c.req.header('Authorization')?.split(' ')[1];
    const { user, error: authError } = await verifyUser(token || null);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    // Get admin data
    const adminData = await kv.get(`user:${user.email}`);
    if (!adminData || adminData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const newsId = c.req.param('id');
    const newsItem = await kv.get(`news:${newsId}`);
    
    if (!newsItem) {
      return c.json({ error: 'News not found' }, 404);
    }
    
    // Verify admin can approve news from this country
    if (newsItem.country !== adminData.country) {
      return c.json({ error: 'Cannot approve news from other countries' }, 403);
    }
    
    // Update status
    newsItem.status = 'approved';
    newsItem.approvedBy = user.email;
    newsItem.approvedAt = new Date().toISOString();
    newsItem.updatedAt = new Date().toISOString();
    
    await kv.set(`news:${newsId}`, newsItem);
    
    return c.json({
      success: true,
      news: newsItem,
    });
  } catch (error) {
    console.error('Error approving news:', error);
    return c.json({ error: 'Failed to approve news' }, 500);
  }
});

// Reject news (admin only)
app.patch('/make-server-abd19537/news/:id/reject', async (c) => {
  try {
    const token = c.req.header('Authorization')?.split(' ')[1];
    const { user, error: authError } = await verifyUser(token || null);
    
    if (authError || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    // Get admin data
    const adminData = await kv.get(`user:${user.email}`);
    if (!adminData || adminData.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403);
    }
    
    const newsId = c.req.param('id');
    const newsItem = await kv.get(`news:${newsId}`);
    
    if (!newsItem) {
      return c.json({ error: 'News not found' }, 404);
    }
    
    // Verify admin can reject news from this country
    if (newsItem.country !== adminData.country) {
      return c.json({ error: 'Cannot reject news from other countries' }, 403);
    }
    
    // Update status
    newsItem.status = 'rejected';
    newsItem.rejectedBy = user.email;
    newsItem.rejectedAt = new Date().toISOString();
    newsItem.updatedAt = new Date().toISOString();
    
    await kv.set(`news:${newsId}`, newsItem);
    
    return c.json({
      success: true,
      news: newsItem,
    });
  } catch (error) {
    console.error('Error rejecting news:', error);
    return c.json({ error: 'Failed to reject news' }, 500);
  }
});

// Health check
app.get('/make-server-abd19537/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
