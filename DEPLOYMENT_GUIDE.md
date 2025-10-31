# 🚀 Deployment Guide

This guide will help you deploy your Location-Based News Platform to production.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:
- ✅ Configured Supabase project
- ✅ Set up environment variables
- ✅ Tested user signup and login
- ✅ Tested admin login and approval workflow
- ✅ Verified file uploads work
- ✅ Tested email verification
- ✅ Created at least one admin account

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Free for personal projects
- Automatic HTTPS
- Global CDN
- Easy environment variables
- Perfect for React apps

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set Environment Variables**
   - Go to Vercel Dashboard
   - Select your project
   - Go to Settings → Environment Variables
   - Add your Supabase credentials:
     - `SUPABASE_URL`
     - `SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`

5. **Redeploy**
   ```bash
   vercel --prod
   ```

**Your URLs:**
- User Portal: `https://your-project.vercel.app/`
- Admin Portal: `https://your-project.vercel.app/?admin=true`

---

### Option 2: Netlify

**Why Netlify?**
- Free tier available
- Easy drag-and-drop deployment
- Custom domains
- Continuous deployment from Git

**Steps:**

1. **Build Your App**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Login**
   ```bash
   netlify login
   ```

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

5. **Set Environment Variables**
   - Go to Netlify Dashboard
   - Site Settings → Environment Variables
   - Add your Supabase credentials

**Your URLs:**
- User Portal: `https://your-site.netlify.app/`
- Admin Portal: `https://your-site.netlify.app/?admin=true`

---

### Option 3: GitHub Pages

**Note:** GitHub Pages is for static sites only. You'll need to build your app first.

**Steps:**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

**Your URLs:**
- User Portal: `https://yourusername.github.io/repository-name/`
- Admin Portal: `https://yourusername.github.io/repository-name/?admin=true`

---

## 🔐 Environment Variables

You need these environment variables from your Supabase project:

| Variable | Where to Find | Description |
|----------|---------------|-------------|
| `SUPABASE_URL` | Supabase → Project Settings → API | Your project URL |
| `SUPABASE_ANON_KEY` | Supabase → Project Settings → API | Anonymous key (public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API | Service role key (private) |

⚠️ **IMPORTANT:** Never commit these to Git! Use environment variables.

---

## 🌍 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for propagation (up to 48 hours)

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS
4. Enable HTTPS

**Your Custom URLs:**
- User Portal: `https://yourdomain.com/`
- Admin Portal: `https://yourdomain.com/?admin=true`

---

## 📱 URL Structure After Deployment

### User Portal Access
```
Production URL:
https://your-domain.com/

Dev URL:
http://localhost:5173/
```

### Admin Portal Access
```
Production URL:
https://your-domain.com/?admin=true

Dev URL:
http://localhost:5173/?admin=true
```

**Alternative (if using path routing):**
```
Admin Portal:
https://your-domain.com/admin
```

---

## 🔧 Post-Deployment Configuration

### 1. Test User Portal
- [ ] Visit main URL
- [ ] Sign up new user
- [ ] Verify email
- [ ] Login
- [ ] Submit test news
- [ ] Upload image/video
- [ ] Test search and filter

### 2. Test Admin Portal
- [ ] Visit `/?admin=true` URL
- [ ] Login with admin credentials
- [ ] View pending news
- [ ] Approve/reject news
- [ ] Verify news appears in user feed

### 3. Configure Google OAuth (Optional)
1. Go to Supabase Dashboard
2. Authentication → Providers
3. Enable Google
4. Add OAuth credentials from Google Cloud Console
5. Test Google login on user portal

See: https://supabase.com/docs/guides/auth/social-login/auth-google

---

## 🔗 Sharing Access

### For Regular Users
Share the main URL:
```
🌐 Local News Hub
https://your-domain.com

Sign up to view and submit local news!
```

### For Administrators
Share the admin URL privately:
```
🔐 Admin Portal (Confidential)
https://your-domain.com/?admin=true

Use your admin credentials to access.
DO NOT share this link publicly.
```

---

## 📊 Monitoring

### Supabase Logs
- Go to Supabase Dashboard
- Edge Functions → Logs
- Monitor API calls and errors

### Frontend Errors
- Use browser console
- Check network tab for failed requests
- Monitor Vercel/Netlify deployment logs

### User Activity
- Check Supabase Auth logs
- Monitor database queries
- Review file upload statistics

---

## 🐛 Common Deployment Issues

### Issue: Environment variables not working
**Solution:**
- Redeploy after adding variables
- Check variable names match exactly
- Ensure no trailing spaces

### Issue: Admin portal not accessible
**Solution:**
- Verify URL includes `?admin=true`
- Check admin account exists in database
- Test with browser console open

### Issue: File uploads failing
**Solution:**
- Check Supabase Storage is configured
- Verify bucket permissions
- Check file size limits

### Issue: News not appearing
**Solution:**
- Verify user's country matches news country
- Check news is approved (for users)
- Check news is pending (for admins)

---

## 🔄 Updating Your Deployment

### Vercel
```bash
# Make your changes
git add .
git commit -m "Update message"
git push

# Or redeploy manually
vercel --prod
```

### Netlify
```bash
# Make your changes
npm run build
netlify deploy --prod
```

---

## 🎯 Production Best Practices

1. **Security**
   - Never expose service role key on frontend
   - Use environment variables for all secrets
   - Enable HTTPS (automatic on Vercel/Netlify)
   - Keep admin URL private

2. **Performance**
   - Enable caching on CDN
   - Optimize images before upload
   - Use lazy loading for news feed
   - Implement pagination for large datasets

3. **Monitoring**
   - Set up error tracking (Sentry, LogRocket)
   - Monitor Supabase usage limits
   - Track user analytics
   - Review admin activity logs

4. **Backups**
   - Regular database backups
   - Export user data periodically
   - Keep deployment configuration documented

---

## 📞 Support After Deployment

If you encounter issues:
1. Check browser console for errors
2. Review Supabase Edge Function logs
3. Test in incognito mode (clear cache)
4. Verify environment variables are set
5. Check Supabase project status

---

## ✅ Deployment Complete!

You now have:
- ✅ Live user portal for public access
- ✅ Secure admin portal for moderation
- ✅ Database connected and working
- ✅ File uploads enabled
- ✅ Email verification active

**Next Steps:**
- Share user portal URL publicly
- Share admin portal URL with moderators only
- Monitor usage and errors
- Gather user feedback
- Iterate and improve!

---

**Congratulations on deploying your Location-Based News Platform! 🎉**
