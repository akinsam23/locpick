# ⚡ Quick Reference Card

## 🌐 Portal Access URLs

```
👤 USER PORTAL
https://your-domain.com/

🔐 ADMIN PORTAL  
https://your-domain.com/?admin=true
```

---

## 🎯 What Each Portal Does

### 👤 User Portal
- Sign up / Login
- Browse approved news
- Submit news
- Upload media
- Search & filter

### 🔐 Admin Portal
- Admin login only
- Review pending news
- Approve / Reject
- Country-restricted

---

## 🚫 Important Rules

1. **NO TOGGLING** - Cannot switch between portals in UI
2. **URL ONLY** - Must change URL to switch
3. **ROLE LOCKED** - Users ≠ Admins
4. **ONE WIREFRAME** - No selector screen

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main app, handles both portals |
| `LoginPage.tsx` | Smart login, detects portal type |
| `NewsFeed.tsx` | User interface |
| `AdminPanel.tsx` | Admin interface |

---

## 🔑 Quick Commands

### Local Development
```bash
npm install
npm run dev
```

### Access Portals Locally
```
User:  http://localhost:5173/
Admin: http://localhost:5173/?admin=true
```

### Deploy to Vercel
```bash
vercel
```

### Deploy to Netlify
```bash
netlify deploy --prod
```

---

## 📚 Documentation Files

| File | What's Inside |
|------|---------------|
| `README.md` | Overview & features |
| `ACCESS_GUIDE.md` | How to access portals |
| `SETUP_GUIDE.md` | Database setup |
| `DEPLOYMENT_GUIDE.md` | Production deployment |
| `PORTAL_SEPARATION_SUMMARY.md` | Technical details |
| `COUNTRIES_GUIDE.md` | 195 countries & 1,500+ cities |
| `DATABASE_CONNECTION_SUMMARY.md` | Backend info |

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't access admin | Add `?admin=true` to URL |
| User blocked from admin | ✅ Working as designed |
| Admin blocked from user | ✅ Working as designed |
| Want to toggle portals | Change URL manually |
| Email verification failed | Code expires in 10 min |

---

## ✅ Testing Checklist

- [ ] User can sign up
- [ ] Email verification works
- [ ] User can login
- [ ] User can submit news
- [ ] Admin can login at `?admin=true`
- [ ] Admin can approve news
- [ ] User blocked from admin portal
- [ ] Admin blocked from user portal

---

## 🎨 Portal Differences

| Feature | User | Admin |
|---------|------|-------|
| Color | Blue | Red |
| Icon | 📰 | 🛡️ |
| Signup | ✅ | ❌ |
| Google Login | ✅ | ❌ |

---

## 🔐 Security Features

✅ Email verification required  
✅ URL-based portal separation  
✅ Role validation on login  
✅ No portal switching in UI  
✅ Country-restricted admin access  

---

## 📞 Need Help?

1. Check `ACCESS_GUIDE.md`
2. Review `SETUP_GUIDE.md`
3. See browser console
4. Check Supabase logs

---

## 🚀 Quick Deploy

```bash
# 1. Install Vercel
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Set env vars in dashboard
# 5. Deploy to production
vercel --prod
```

---

## 💡 Remember

- **Two separate portals** - User & Admin
- **No UI toggles** - URL-based only
- **Role validation** - Enforced on login
- **One codebase** - One wireframe
- **Clean separation** - No confusion

---

**That's it! You're ready to go! 🎉**