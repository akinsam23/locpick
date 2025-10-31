# 📰 Location-Based News Platform

A comprehensive news platform with **completely separate** user and admin interfaces. No toggling between portals - they are accessed via different URLs and completely isolated.

## 🌟 Key Features

### User Features
- ✅ **Email Verification** - 6-digit code sent on signup
- ✅ **Google OAuth Ready** - Sign up with Gmail (requires config)
- ✅ **News Submission** - Upload images, videos, and live feeds
- ✅ **Location Filtering** - Browse news by city
- ✅ **Search & Sort** - Find relevant news quickly
- ✅ **Country-Based** - Only see news from your region

### Admin Features
- ✅ **Completely Separate Portal** - No access from user interface
- ✅ **URL-Based Access** - Only accessible via special URL
- ✅ **Approval Workflow** - Review and moderate submissions
- ✅ **Country Restriction** - Only manage your assigned country
- ✅ **Protected Interface** - Cannot be accessed by regular users

### Security
- 🔐 **Email Verification** - All users must verify email
- 🔐 **Portal Isolation** - No way to toggle between user and admin
- 🔐 **Role Validation** - Users blocked from admin portal
- 🔐 **URL-Based Separation** - Different access points
- 🔐 **Country Isolation** - Admins restricted to their country

## 🚀 Quick Start

### Access the User Portal
```
URL: https://your-domain.com/
```
1. Open the application at the main URL
2. Sign up with your email
3. Verify your email with the 6-digit code
4. Start browsing and submitting news!

### Access the Admin Portal
```
URL: https://your-domain.com/?admin=true
```
1. Add `?admin=true` to the URL
2. Login with admin credentials
3. Review and approve pending news submissions

> **Important:** There is NO way to switch between portals from within the app. Users cannot access the admin portal and admins cannot access the user portal without changing the URL.

## 📁 Project Structure

```
├── App.tsx                          # Main application (handles both portals)
├── components/
│   ├── LoginPage.tsx                # Smart login (detects portal type)
│   ├── SignupPage.tsx               # User registration
│   ├── EmailVerification.tsx        # Email verification
│   ├── NewsFeed.tsx                 # News display (users)
│   ├── SubmitNewsPage.tsx           # News submission
│   ├── AdminPanel.tsx               # Admin dashboard
│   └── ui/                          # Shadcn components
├── supabase/functions/server/
│   └── index.tsx                    # Backend API
├── utils/
│   └── api.ts                       # API client
└── Documentation/
    ├── ACCESS_GUIDE.md              # How to access portals
    ├── SETUP_GUIDE.md               # Detailed setup
    ├── DATABASE_CONNECTION_SUMMARY.md
    └── GITHUB_UPLOAD_INSTRUCTIONS.md
```

## 🛠️ Tech Stack

- **Frontend:** React + TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn/ui
- **Backend:** Supabase Edge Functions (Hono)
- **Database:** Supabase (KV Store)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage

## 🎯 Portal Access

### User Portal (Main Application)

**URL:** `https://your-domain.com/`

**Features:**
- User signup and login
- Email verification
- Browse approved news
- Submit news with media
- Location-based filtering
- Search and sort

**Who Can Access:**
- Anyone can create an account
- Only verified users can login
- No admin access from here

### Admin Portal (Restricted)

**URL:** `https://your-domain.com/?admin=true`

**Features:**
- Admin-only login
- Review pending submissions
- Approve or reject news
- Country-restricted access
- View approval history

**Who Can Access:**
- Only admin accounts
- Must use admin URL
- Regular users are blocked

## 🔑 Test Accounts

### Create Test User
1. Go to user portal: `https://your-domain.com/`
2. Click "Sign up"
3. Complete registration
4. Verify email with 6-digit code

### Create Test Admin
1. Use database setup or backend API
2. Create admin with secret code
3. Access via: `https://your-domain.com/?admin=true`

## 🌍 Supported Countries

**195+ countries** covering all inhabited continents!

### Countries with States/Provinces:
- United States (50 cities with state codes)
- Canada (30 cities with provinces)
- Australia (25 cities with states)
- Germany (25 cities with states)
- India (32 cities with states)
- China (25 cities with provinces)
- Brazil (20 cities with states)
- Mexico (20 cities with states)
- Nigeria (20 cities with states)
- South Africa (15 cities with provinces)
- Russia (20 major cities)

### Global Coverage:
- **Africa:** 54 countries
- **Asia:** 48 countries
- **Europe:** 44 countries
- **North America:** 23 countries
- **South America:** 12 countries
- **Oceania:** 14 countries

**Total:** 1,500+ cities worldwide

See **COUNTRIES_GUIDE.md** for complete list and details.

---

## 📖 Documentation

| File | Description |
|------|-------------|
| **ACCESS_GUIDE.md** | Complete guide to accessing both portals |
| **SETUP_GUIDE.md** | Database setup and configuration |
| **DATABASE_CONNECTION_SUMMARY.md** | Technical implementation details |
| **GITHUB_UPLOAD_INSTRUCTIONS.md** | How to deploy and upload |

## 🔄 User Flow

### User Journey
```
Visit Main URL → Sign Up → Email Verification → Login 
    → Browse News → Submit News → Awaiting Admin Approval
```

### Admin Journey
```
Visit Admin URL → Login as Admin → View Pending News 
    → Approve/Reject → News Published to User Feed
```

## 🔒 Security Features

### Portal Separation
- **URL-Based Access:** Different URLs for different portals
- **No Toggle Buttons:** Cannot switch between portals
- **Role Validation:** Login validates role matches portal
- **Blocked Cross-Access:** Users blocked from admin portal

### Email Verification
- 6-digit codes
- Required before login
- Prevents fake accounts

### Admin Protection
- Only accessible via special URL
- Role-based authentication
- Country-restricted access

## 📊 Portal Comparison

| Feature | User Portal | Admin Portal |
|---------|-------------|--------------|
| **Access URL** | `/` (main) | `/?admin=true` |
| **Signup** | Email + Google | Manual only |
| **Verification** | Required | Not required |
| **Submit News** | ✅ | ❌ |
| **Approve News** | ❌ | ✅ |
| **Browse News** | Approved only | Pending only |
| **Toggle Access** | ❌ No | ❌ No |

## 🎨 Interface Differences

### User Portal Design
- Blue/Indigo gradient background
- "Local News Hub" branding
- Newspaper icon
- Submit news button
- Location selector

### Admin Portal Design
- Rose/Red gradient background
- "Admin Portal" branding
- Shield icon
- Approval buttons
- Country restriction notice

## 🔧 Customization

### Change Portal Detection
Edit `App.tsx`:
```typescript
const isAdminPortal = window.location.pathname.includes("/admin") || 
                      window.location.search.includes("admin=true");
```

### Add More Countries
Edit country lists in:
- `CountrySelector.tsx`
- Backend validation

### Configure Google OAuth
1. Enable in Supabase Dashboard
2. Configure Google Cloud Console
3. Add credentials to Supabase

See: https://supabase.com/docs/guides/auth/social-login/auth-google

## 🐛 Troubleshooting

**Cannot access admin portal**
- Ensure URL has `?admin=true`
- Check you're using admin credentials
- Verify admin account exists in database

**Blocked from admin portal**
- Admin portal blocks regular users
- Create admin account via backend
- Use correct admin URL

**Want to switch portals**
- Change the URL manually
- No in-app switching available
- This is a security feature

**Email verification failed**
- Codes expire in 10 minutes
- Request a new code
- Check email format

**News not appearing**
- Users see approved news only
- Admins see pending news only
- Check country filter matches

## 🚀 Deployment

### Option 1: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy
```

### Share URLs
- **Public:** Share main URL with all users
- **Private:** Share admin URL only with administrators

## 📤 Uploading to GitHub

See **GITHUB_UPLOAD_INSTRUCTIONS.md** for:
- GitHub Web Interface method
- GitHub Desktop method
- Git command line method

## 🆘 Support

- Check **ACCESS_GUIDE.md** for portal access help
- View browser console for errors
- Check Supabase dashboard logs
- Review Edge Function logs

## 📜 License

MIT License - Feel free to use and modify

## 🙏 Credits

Built with:
- React + TypeScript
- Supabase
- Tailwind CSS v4
- Shadcn/ui
- Figma Make

---

**Ready to start? See ACCESS_GUIDE.md for detailed portal access instructions!** 🚀