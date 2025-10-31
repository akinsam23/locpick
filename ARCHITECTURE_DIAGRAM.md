# 🏗️ Application Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Location-Based News Platform                  │
│                         Single Codebase                          │
└─────────────────────────────────────────────────────────────────┘
                                │
                    URL Detection Logic
                    (App.tsx checks URL)
                                │
                ┌───────────────┴───────────────┐
                │                               │
                ▼                               ▼
    ┌───────────────────────┐       ┌───────────────────────┐
    │    USER PORTAL        │       │    ADMIN PORTAL       │
    │  (Main Interface)     │       │  (Restricted Access)  │
    └───────────────────────┘       └───────────────────────┘
```

---

## Portal Separation Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         App.tsx                                  │
│                                                                   │
│  const isAdminPortal = window.location.pathname.includes("/admin") ||│
│                       window.location.search.includes("admin=true")  │
│                                                                   │
│  if (isAdminPortal) {                                           │
│    → Render Admin Interface                                     │
│  } else {                                                       │
│    → Render User Interface                                      │
│  }                                                              │
└─────────────────────────────────────────────────────────────────┘
```

---

## User Portal Flow

```
┌─────────────────┐
│ User Visits     │
│ /               │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Not Logged In?  │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐  ┌────────┐
│ Login  │  │ Signup │
└───┬────┘  └───┬────┘
    │           │
    │           ▼
    │     ┌──────────────┐
    │     │ Email Verify │
    │     └──────┬───────┘
    │            │
    └────────────┴────────┐
                          ▼
                  ┌───────────────┐
                  │ News Feed     │
                  │ (User View)   │
                  └───────┬───────┘
                          │
                ┌─────────┴─────────┐
                ▼                   ▼
        ┌──────────────┐    ┌──────────────┐
        │ Submit News  │    │ Browse News  │
        └──────────────┘    └──────────────┘
```

---

## Admin Portal Flow

```
┌─────────────────┐
│ Admin Visits    │
│ /?admin=true    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Not Logged In?  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Admin Login     │
│ (Only)          │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Validate Role   │
│ Must be "admin" │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Admin Panel     │
│ (Review News)   │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐  ┌────────┐
│Approve │  │Reject  │
└────────┘  └────────┘
```

---

## Authentication Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    Login Request                             │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Check Portal    │
                │ Type from URL   │
                └────────┬────────┘
                         │
            ┌────────────┴────────────┐
            │                         │
            ▼                         ▼
    ┌──────────────┐          ┌──────────────┐
    │ User Portal  │          │ Admin Portal │
    │ role="user"  │          │ role="admin" │
    └──────┬───────┘          └──────┬───────┘
           │                         │
           ▼                         ▼
    ┌──────────────┐          ┌──────────────┐
    │ Validate:    │          │ Validate:    │
    │ Must be user │          │ Must be admin│
    └──────┬───────┘          └──────┬───────┘
           │                         │
    ┌──────┴───────┐          ┌──────┴───────┐
    ▼              ▼          ▼              ▼
┌────────┐    ┌────────┐  ┌────────┐    ┌────────┐
│Success │    │ Error  │  │Success │    │ Error  │
│Grant   │    │ Block  │  │Grant   │    │ Block  │
│Access  │    │ Login  │  │Access  │    │ Login  │
└────────┘    └────────┘  └────────┘    └────────┘
```

---

## News Submission & Approval Flow

```
┌──────────────┐
│ User Submits │
│ News         │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Upload Files │
│ (if any)     │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Save to Database │
│ status: "pending"│
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Notification:    │
│ "Under Review"   │
└──────────────────┘

       │
       │ Admin Reviews
       ▼
┌──────────────────┐
│ Admin Panel      │
│ Shows Pending    │
└──────┬───────────┘
       │
  ┌────┴────┐
  ▼         ▼
┌─────┐   ┌──────┐
│Approve  │Reject│
└──┬──┘   └──┬───┘
   │         │
   ▼         ▼
┌──────┐   ┌──────┐
│status│   │status│
│=     │   │=     │
│approved  │rejected
└──┬───┘   └──────┘
   │
   ▼
┌────────────┐
│ Visible to │
│ Users      │
└────────────┘
```

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│                                                              │
│  ┌──────────────┐              ┌──────────────┐           │
│  │ User Portal  │              │ Admin Portal │           │
│  └──────┬───────┘              └──────┬───────┘           │
│         │                              │                   │
└─────────┼──────────────────────────────┼───────────────────┘
          │                              │
          └──────────────┬───────────────┘
                         │
                         ▼
          ┌──────────────────────────┐
          │    API Client (api.ts)    │
          │  - login()                │
          │  - signup()               │
          │  - submitNews()           │
          │  - approveNews()          │
          └──────────────┬────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│           Supabase Edge Function (Hono Server)              │
│                                                              │
│  Routes:                                                     │
│  POST /signup              → Create user account            │
│  POST /login               → Authenticate user              │
│  POST /verify-email        → Verify email code              │
│  GET  /news                → Fetch news (filtered)          │
│  POST /news                → Submit news                    │
│  POST /news/:id/approve    → Approve news                   │
│  POST /news/:id/reject     → Reject news                    │
│  POST /upload              → Upload files                   │
│                                                              │
└──────────────┬──────────────────────────────────┬───────────┘
               │                                  │
               ▼                                  ▼
    ┌──────────────────┐              ┌──────────────────┐
    │ Supabase Database│              │ Supabase Storage │
    │   (KV Store)     │              │  (File Uploads)  │
    │                  │              │                  │
    │  kv_store_abd19537              │  make-abd19537-* │
    │  - user:*        │              │  - images/       │
    │  - news:*        │              │  - videos/       │
    │  - verify:*      │              │                  │
    └──────────────────┘              └──────────────────┘
```

---

## File Structure Map

```
📁 Project Root
│
├── 📄 App.tsx ★ MAIN APP - Portal Router
│   ├─ Detects URL
│   ├─ Renders User Portal OR Admin Portal
│   └─ Handles all authentication
│
├── 📁 components/
│   ├── 📄 LoginPage.tsx ★ Smart Login
│   │   └─ Adapts UI based on portal type
│   │
│   ├── 📄 NewsFeed.tsx (User Interface)
│   ├── 📄 AdminPanel.tsx (Admin Interface)
│   ├── 📄 SignupPage.tsx
│   ├── 📄 SubmitNewsPage.tsx
│   ├── 📄 EmailVerification.tsx
│   └── 📁 ui/ (Shadcn components)
│
├── 📁 utils/
│   ├── 📄 api.ts ★ API Client
│   └── 📁 supabase/
│       └── 📄 info.tsx (Credentials)
│
├── 📁 supabase/
│   └── 📁 functions/
│       └── 📁 server/
│           ├── 📄 index.tsx ★ Backend Server
│           └── 📄 kv_store.tsx (Database Utility)
│
└── 📁 Documentation/
    ├── 📄 README.md
    ├── 📄 ACCESS_GUIDE.md
    ├── 📄 SETUP_GUIDE.md
    ├── 📄 DEPLOYMENT_GUIDE.md
    └── 📄 ... (more docs)
```

---

## URL-Based Portal Detection

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser URL Bar                           │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
            ┌───────────────────────┐
            │ URL Parser (App.tsx)  │
            └───────────┬───────────┘
                        │
        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼
┌───────────────┐               ┌───────────────┐
│ URL contains  │               │ URL contains  │
│ "/admin"      │               │ "?admin=true" │
│               │               │               │
│ OR            │               │ OR            │
└───────┬───────┘               └───────┬───────┘
        │                               │
        └───────────────┬───────────────┘
                        │
                    YES │ NO
        ┌───────────────┴───────────────┐
        ▼                               ▼
┌───────────────┐               ┌───────────────┐
│ isAdminPortal │               │ isAdminPortal │
│ = true        │               │ = false       │
│               │               │               │
│ → ADMIN UI    │               │ → USER UI     │
└───────────────┘               └───────────────┘
```

---

## Component Rendering Logic

```
App.tsx Decision Tree:

┌─ Start ─┐
│         │
│ Check   │
│ URL     │
└────┬────┘
     │
     ▼
Is Admin Portal?
     │
┌────┴────┐
│         │
YES       NO
│         │
▼         ▼
┌───────────────────┐    ┌───────────────────┐
│ ADMIN PORTAL      │    │ USER PORTAL       │
│                   │    │                   │
│ Logged In?        │    │ Logged In?        │
│   NO → Login      │    │   NO → Login/     │
│   YES → Panel     │    │         Signup    │
│                   │    │   YES → Feed/     │
│ Login validates:  │    │         Submit    │
│ - Must be admin   │    │                   │
│ - Blocks users    │    │ Login validates:  │
│                   │    │ - Must be user    │
│ Shows:            │    │ - Blocks admins   │
│ - Admin Panel     │    │                   │
│ - Pending News    │    │ Shows:            │
│ - Approve/Reject  │    │ - News Feed       │
│                   │    │ - Submit Button   │
│ Design:           │    │ - Search/Filter   │
│ - Red theme       │    │                   │
│ - Shield icon     │    │ Design:           │
│                   │    │ - Blue theme      │
│                   │    │ - Newspaper icon  │
└───────────────────┘    └───────────────────┘
```

---

## Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                           │
└─────────────────────────────────────────────────────────────┘

Layer 1: URL-Based Separation
┌─────────────────────────────────────────┐
│ - User portal: /                        │
│ - Admin portal: /?admin=true            │
│ - No UI toggles                         │
└─────────────────────────────────────────┘
                    ↓
Layer 2: Role Validation on Login
┌─────────────────────────────────────────┐
│ - User accounts blocked from admin      │
│ - Admin accounts blocked from user      │
│ - Enforced in handleLogin()             │
└─────────────────────────────────────────┘
                    ↓
Layer 3: Email Verification
┌─────────────────────────────────────────┐
│ - 6-digit codes                         │
│ - 10-minute expiration                  │
│ - Required before access                │
└─────────────────────────────────────────┘
                    ↓
Layer 4: Backend Authentication
┌─────────────────────────────────────────┐
│ - Supabase Auth tokens                  │
│ - JWT validation                        │
│ - Role-based permissions                │
└─────────────────────────────────────────┘
                    ↓
Layer 5: Country Restriction
┌─────────────────────────────────────────┐
│ - Users see their country only          │
│ - Admins moderate their country only    │
│ - Database-level filtering              │
└─────────────────────────────────────────┘
```

---

## Database Schema (Conceptual)

```
KV Store Structure:

user:{email}
├─ email: string
├─ name: string
├─ password: string (hashed)
├─ role: "user" | "admin"
├─ country: string (country code)
├─ verified: boolean
└─ createdAt: timestamp

news:{id}
├─ id: string
├─ title: string
├─ description: string
├─ location: string
├─ country: string
├─ category: string
├─ imageUrl: string (optional)
├─ videoUrl: string (optional)
├─ liveFeedUrl: string (optional)
├─ status: "pending" | "approved" | "rejected"
├─ submittedBy: string (user email)
└─ updatedAt: timestamp

verify:{email}
├─ code: string (6 digits)
├─ expiresAt: timestamp
└─ email: string
```

---

## State Management Flow

```
┌─────────────────────────────────────────┐
│           App.tsx State                 │
│                                         │
│  - user (User | null)                   │
│  - accessToken (string | null)          │
│  - newsData (NewsItem[])                │
│  - currentPage (AuthPage)               │
│  - appPage (AppPage)                    │
│  - isLoading (boolean)                  │
│  - pendingVerification (object | null)  │
│                                         │
└─────────────┬───────────────────────────┘
              │
              │ Passed down as props
              ▼
┌─────────────────────────────────────────┐
│           Child Components              │
│                                         │
│  LoginPage → receives onLogin callback  │
│  SignupPage → receives onSignup callback│
│  NewsFeed → receives news array         │
│  AdminPanel → receives news array       │
│  SubmitNewsPage → receives onSubmit     │
│                                         │
└─────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Production Deployment                     │
└─────────────────────────────────────────────────────────────┘

Option 1: Vercel
┌─────────────────┐
│ GitHub Repo     │
│                 │
│ Push code       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐     Environment Variables
│ Vercel Deploy   │ ←─  - SUPABASE_URL
│                 │     - SUPABASE_ANON_KEY
│ Auto build &    │     - SUPABASE_SERVICE_ROLE_KEY
│ deploy          │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Global CDN      │
│                 │
│ HTTPS enabled   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────┐
│ Live URLs:                      │
│ - your-app.vercel.app/          │
│ - your-app.vercel.app/?admin=true│
└─────────────────────────────────┘


Option 2: Netlify
(Similar flow with Netlify CI/CD)

Option 3: Custom Server
┌─────────────────┐
│ Build locally   │
│ npm run build   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Upload to       │
│ web server      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Configure       │
│ nginx/apache    │
└─────────────────┘
```

---

**This architecture ensures complete separation while maintaining a single codebase! 🎯**
