# Access Guide - User and Admin Portals

This application has **two completely separate interfaces** with no way to toggle between them. Users cannot access the admin portal and admins cannot access the user portal from within the application.

## 🌐 User Portal (Main Application)

**Access URL:** `https://your-domain.com/`

### Features:
- User signup and login
- Email verification with 6-digit codes
- Google OAuth login (requires setup)
- View approved news from your country
- Submit news with images, videos, and live feed URLs
- Filter and search news by location
- Sort by most recent or oldest

### How to Access:
1. Open the application at the main URL (default homepage)
2. Sign up for a new account or login with existing credentials
3. Only **USER** accounts can access this portal

---

## 🔐 Admin Portal (Restricted Access)

**Access URL:** `https://your-domain.com/?admin=true`

Or if using path-based routing:
`https://your-domain.com/admin`

### Features:
- Admin login (admins only)
- Review pending news submissions
- Approve or reject news from assigned country
- Country-restricted access
- View approved and rejected news history

### How to Access:
1. Add `?admin=true` to the URL, OR navigate to `/admin` path
2. Login with admin credentials
3. Only **ADMIN** accounts can access this portal

### Security:
- Regular users attempting to login on the admin portal will be denied
- Admins attempting to login on the user portal will be denied
- There are no links or buttons to switch between portals
- Access is strictly enforced by URL checking

---

## 🎯 Quick Start

### For Regular Users:
```
1. Go to: https://your-domain.com/
2. Click "Sign up"
3. Enter your details and verify your email
4. Start viewing and submitting news!
```

### For Admins:
```
1. Go to: https://your-domain.com/?admin=true
2. Login with your admin credentials
3. Review and approve news submissions
```

---

## 🔑 Test Accounts

After running the database setup, you can create test accounts:

### Test User Account:
- Email: `user@test.com`
- Password: `password123`
- Role: User
- Country: United States (US)

### Test Admin Account:
- Email: `admin@test.com`
- Password: `admin123`
- Role: Admin
- Country: United States (US)

---

## 📝 Important Notes

1. **No Cross-Portal Access:** Once logged in, users cannot access the admin portal and vice versa
2. **URL-Based Separation:** The portals are separated by URL parameters/paths only
3. **Role Validation:** Login attempts are validated to ensure users can only access their designated portal
4. **Country Restriction:** Admins can only see and approve news from their assigned country
5. **Persistent Sessions:** User sessions persist across page refreshes

---

## 🛠️ For Developers

### Detecting Which Portal:
The application uses this logic to determine the portal:

```typescript
const isAdminPortal = window.location.pathname.includes("/admin") || 
                      window.location.search.includes("admin=true");
```

### Portal Switching (Development Only):
During development, you can manually switch portals by:
- Adding/removing `?admin=true` from the URL
- Changing the path to `/admin` or `/`
- Refreshing the page after URL change

### Production Deployment:
- Deploy to your hosting platform (Vercel, Netlify, etc.)
- Share the main URL with users
- Share the admin URL (`?admin=true`) only with administrators
- Consider implementing proper routing with React Router for cleaner URLs

---

## 🚀 Deployment Checklist

- [ ] Set up Supabase project and configure environment variables
- [ ] Test user signup and login flow
- [ ] Test admin login and approval flow
- [ ] Verify country-based filtering works
- [ ] Test file uploads (images/videos)
- [ ] Configure Google OAuth (optional)
- [ ] Share user portal URL publicly
- [ ] Share admin portal URL privately with authorized admins only

---

## 📞 Support

For issues or questions:
1. Check the SETUP_GUIDE.md for database configuration
2. Review DATABASE_CONNECTION_SUMMARY.md for backend details
3. See GITHUB_UPLOAD_INSTRUCTIONS.md for deployment steps
