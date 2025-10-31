# Location-Based News Platform - Setup Guide

## 🎉 Congratulations!

Your location-based news platform is now fully connected to Supabase with a working database backend!

## ✅ What's Been Configured

### Database & Authentication
- **Supabase Database**: All data is now persisted using Supabase's KV store
- **User Authentication**: Secure signup/login with Supabase Auth
- **File Storage**: Images and videos are uploaded to Supabase Storage
- **Role-Based Access**: User and Admin roles with country-based permissions

### Features Implemented
1. **User Management**
   - User signup with email, password, name, and country
   - Secure login for both users and admins
   - Country-based content filtering

2. **News Submission**
   - Users can submit news with title, description, category, and location
   - Upload images and videos
   - Add live feed URLs
   - All submissions go to pending status

3. **Admin Approval System**
   - Admins can only see/approve news from their assigned country
   - Approve or reject news submissions
   - Approved news appears in user feeds

4. **News Feed**
   - Location-based filtering
   - Search functionality
   - Time-based sorting
   - Category filtering

## 🚀 Getting Started

### 1. Create Test Accounts

**Admin Account:**
1. Go to "Database Setup" wireframe
2. Click "Create Test Admin"
3. Use these credentials:
   - Email: `admin@test.com`
   - Password: `admin123`
   - Country: United States

**User Account:**
1. Go to "Full Application Flow"
2. Click "Sign Up"
3. Create an account with your details

### 2. Test the Workflow

1. **Login as User**
   - Submit a news article
   - Upload an image
   - See it go to pending status

2. **Login as Admin**
   - See pending news from your country
   - Approve or reject submissions

3. **View as User**
   - See approved news in your feed
   - Search and filter content

## 📁 Project Structure

```
/
├── App.tsx                           # Main app with wireframe selector
├── components/
│   ├── WireframeSelector.tsx         # Landing page for selecting views
│   ├── WireframeWrapper.tsx          # Wrapper with back navigation
│   ├── SetupInstructions.tsx         # Database setup guide
│   ├── LoginPage.tsx                 # Login interface
│   ├── SignupPage.tsx                # User registration
│   ├── NewsFeed.tsx                  # News display for users
│   ├── SubmitNewsPage.tsx            # News submission form
│   ├── AdminPanel.tsx                # Admin approval interface
│   └── ui/                           # Shadcn UI components
├── supabase/
│   └── functions/server/
│       └── index.tsx                 # Backend API server
└── utils/
    ├── api.ts                        # API client functions
    └── supabase/
        └── info.tsx                  # Supabase config (auto-generated)
```

## 🌐 API Endpoints

All endpoints are prefixed with `/make-server-abd19537`

### Authentication
- `POST /signup` - Create new user account
- `POST /login` - Authenticate user/admin
- `POST /create-admin` - Create admin account

### News
- `GET /news` - Get news (filterable by country, location, status)
- `POST /news` - Submit news (requires auth)
- `PATCH /news/:id/approve` - Approve news (admin only)
- `PATCH /news/:id/reject` - Reject news (admin only)

### Media
- `POST /upload` - Upload image/video files

## 🔒 Security Notes

- All passwords are stored securely using Supabase Auth
- Admin actions require valid authentication tokens
- Admins can only approve news from their assigned country
- File uploads are restricted to authenticated users
- Media files are stored in private buckets with signed URLs

## 📤 Pushing to GitHub

Figma Make cannot automatically push code to GitHub, but you can do it manually:

### Option 1: GitHub Desktop
1. Download your project files
2. Open GitHub Desktop
3. Create a new repository
4. Add your files and commit
5. Publish to GitHub

### Option 2: Git Command Line
1. Download your project files
2. Open terminal in project folder
3. Run these commands:

```bash
git init
git add .
git commit -m "Initial commit - Location-based news platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Option 3: Upload Directly to GitHub
1. Create a new repository on GitHub.com
2. Click "uploading an existing file"
3. Drag and drop your project files
4. Commit the upload

## 🛠️ Customization Ideas

- Add more countries to the `COUNTRIES` array in LoginPage.tsx
- Customize news categories in SubmitNewsPage.tsx
- Add email notifications when news is approved
- Implement real-time updates using Supabase subscriptions
- Add user profiles and bio pages
- Create analytics dashboard for admins
- Add commenting system on news articles

## 📚 Technologies Used

- **React** - Frontend framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn/ui** - UI components
- **Supabase** - Backend database, auth, and storage
- **Hono** - Edge function web server

## 🐛 Troubleshooting

**Login fails:**
- Make sure you created the account first via signup
- Check that email and password are correct
- Verify you selected the correct role (user/admin)

**News not appearing:**
- Users only see approved news from their country
- Admins only see pending news from their country
- Check the status filter

**File upload errors:**
- Files must be under 50MB
- Check that you're logged in
- Verify file format is supported

## 📞 Support

For issues with:
- **Supabase**: Check the Supabase dashboard and logs
- **UI/Frontend**: Check browser console for errors
- **Backend**: Check Supabase Edge Function logs

## 🎓 Next Steps

1. Test all features thoroughly
2. Create more admin accounts for different countries
3. Invite users to test the platform
4. Customize branding and colors
5. Deploy to production when ready
6. Set up custom domain (optional)

---

Happy building! 🚀
