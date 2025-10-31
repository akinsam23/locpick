import { useState, useEffect } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { NewsFeed } from "./components/NewsFeed";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { SubmitNewsPage } from "./components/SubmitNewsPage";
import { EmailVerification } from "./components/EmailVerification";
import { NewsItem } from "./components/NewsCard";
import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";
import { LogOut, Newspaper, Shield } from "lucide-react";
import { toast } from "sonner";
import * as api from "./utils/api";

type AuthPage = "login" | "signup" | "verify-email";
type AppPage = "feed" | "submit";
type User = {
  email: string;
  name: string;
  role: "user" | "admin";
  country: string;
  adminLinkToken?: string;
};

export default function App() {
  // Determine if this is admin portal or user portal based on URL
  const isAdminPortal = window.location.pathname.includes("/admin") || 
                        window.location.search.includes("admin=true");
  
  const [currentPage, setCurrentPage] = useState<AuthPage>("login");
  const [appPage, setAppPage] = useState<AppPage>("feed");
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [newsData, setNewsData] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingVerification, setPendingVerification] = useState<{
    email: string;
    password: string;
    verificationCode?: string;
  } | null>(null);

  // Load news data when user logs in
  useEffect(() => {
    if (user) {
      loadNews();
    }
  }, [user]);

  const loadNews = async () => {
    try {
      setIsLoading(true);
      const filters: any = {};
      
      // Admins see pending news from their country
      if (user?.role === "admin") {
        filters.country = user.country;
        filters.status = "pending";
      } else if (user?.role === "user") {
        // Users see approved news from their country
        filters.country = user.country;
        filters.status = "approved";
      }
      
      const { news } = await api.getNews(filters);
      
      // Convert updatedAt strings to Date objects
      const newsWithDates = news.map(item => ({
        ...item,
        updatedAt: new Date(item.updatedAt),
      }));
      
      setNewsData(newsWithDates);
    } catch (error) {
      console.error("Error loading news:", error);
      toast.error("Failed to load news");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (email: string, password: string, role: "user" | "admin", country: string) => {
    // Validate role matches portal type
    if (isAdminPortal && role !== "admin") {
      toast.error("This is the admin portal. Please use admin credentials.");
      return;
    }
    if (!isAdminPortal && role !== "user") {
      toast.error("This is the user portal. Admins cannot login here.");
      return;
    }

    try {
      setIsLoading(true);
      const { user: userData, accessToken: token } = await api.login(email, password, role);
      
      setUser(userData);
      setAccessToken(token);
      toast.success("Login successful!");
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(error.message || "Login failed");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (name: string, email: string, password: string, country: string) => {
    try {
      setIsLoading(true);
      const { user: userData, verificationCode, message } = await api.signup(name, email, password, country);
      
      // Store pending verification info
      setPendingVerification({
        email,
        password,
        verificationCode,
      });
      
      // Switch to verification page
      setCurrentPage("verify-email");
      toast.success(message);
    } catch (error: any) {
      console.error("Signup error:", error);
      toast.error(error.message || "Signup failed");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyEmail = async (code: string) => {
    if (!pendingVerification) return;
    
    try {
      setIsLoading(true);
      await api.verifyEmail(pendingVerification.email, code);
      
      // Auto-login after verification
      const { user: loginUser, accessToken: token } = await api.login(
        pendingVerification.email,
        pendingVerification.password
      );
      
      setUser(loginUser);
      setAccessToken(token);
      setPendingVerification(null);
      toast.success("Email verified! Welcome to Local News Hub!");
    } catch (error: any) {
      console.error("Verification error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async (country: string) => {
    toast.error("Google Sign-In Setup Required");
    toast.info("Please configure Google OAuth in your Supabase dashboard first");
    
    setTimeout(() => {
      toast.info("For now, please use email signup which is fully configured");
    }, 2000);
  };

  const handleLogout = () => {
    setUser(null);
    setAccessToken(null);
    setNewsData([]);
    setCurrentPage("login");
    toast.success("Logged out successfully");
  };

  const handleApprove = async (id: string) => {
    if (!accessToken) return;
    
    try {
      const newsId = id.replace('news:', '');
      await api.approveNews(newsId, accessToken);
      await loadNews();
      toast.success("News approved successfully!");
    } catch (error: any) {
      console.error("Approve error:", error);
      toast.error(error.message || "Failed to approve news");
    }
  };

  const handleReject = async (id: string) => {
    if (!accessToken) return;
    
    try {
      const newsId = id.replace('news:', '');
      await api.rejectNews(newsId, accessToken);
      await loadNews();
      toast.error("News rejected.");
    } catch (error: any) {
      console.error("Reject error:", error);
      toast.error(error.message || "Failed to reject news");
    }
  };

  const handleSubmitNews = async (newsData: {
    title: string;
    description: string;
    category: string;
    location: string;
    imageFile: File | null;
    videoFile: File | null;
    liveFeedUrl: string;
  }) => {
    if (!accessToken) {
      toast.error("You must be logged in to submit news");
      return;
    }

    try {
      setIsLoading(true);
      let imageUrl = "";
      let videoUrl = "";

      if (newsData.imageFile) {
        const { url } = await api.uploadFile(newsData.imageFile, accessToken);
        imageUrl = url;
      }

      if (newsData.videoFile) {
        const { url } = await api.uploadFile(newsData.videoFile, accessToken);
        videoUrl = url;
      }

      await api.submitNews(
        {
          title: newsData.title,
          description: newsData.description,
          category: newsData.category,
          location: newsData.location,
          imageUrl,
          videoUrl,
          liveFeedUrl: newsData.liveFeedUrl,
        },
        accessToken
      );

      setAppPage("feed");
      toast.success("News submitted successfully! It will be reviewed by an admin.");
      await loadNews();
    } catch (error: any) {
      console.error("Submit news error:", error);
      toast.error(error.message || "Failed to submit news");
    } finally {
      setIsLoading(false);
    }
  };

  // ADMIN PORTAL INTERFACE
  if (isAdminPortal) {
    // Show email verification page for admin
    if (currentPage === "verify-email" && pendingVerification) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-red-100">
          <div className="bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-rose-600" />
                <h1 className="text-xl">Admin Portal - Email Verification</h1>
              </div>
            </div>
          </div>
          <EmailVerification
            email={pendingVerification.email}
            verificationCode={pendingVerification.verificationCode}
            onVerify={handleVerifyEmail}
            onResend={() => toast.info("Verification code resent!")}
          />
          <Toaster />
        </div>
      );
    }

    // Show admin login if not logged in
    if (!user) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-red-100">
          <div className="bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-rose-600" />
                <h1 className="text-xl">Admin Portal</h1>
              </div>
              <div className="text-sm text-gray-600">
                Restricted Access
              </div>
            </div>
          </div>
          <div className="p-4">
            <LoginPage
              onLogin={handleLogin}
              onNavigateToSignup={() => toast.error("Only existing admins can access this portal")}
            />
          </div>
          <Toaster />
        </div>
      );
    }

    // Show admin panel
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-rose-600" />
              <div>
                <h1 className="text-xl">Admin Portal</h1>
                <p className="text-sm text-gray-600">Logged in as {user.email}</p>
              </div>
            </div>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
        <AdminPanel
          news={newsData}
          onApprove={handleApprove}
          onReject={handleReject}
          adminCountry={user.country}
        />
        <Toaster />
      </div>
    );
  }

  // USER PORTAL INTERFACE
  // Show email verification page
  if (currentPage === "verify-email" && pendingVerification) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Newspaper className="h-6 w-6 text-indigo-600" />
              <h1 className="text-xl">Local News Hub - Email Verification</h1>
            </div>
          </div>
        </div>
        <EmailVerification
          email={pendingVerification.email}
          verificationCode={pendingVerification.verificationCode}
          onVerify={handleVerifyEmail}
          onResend={() => toast.info("Verification code resent!")}
        />
        <Toaster />
      </div>
    );
  }

  // Show auth pages if user is not logged in
  if (!user) {
    if (currentPage === "login") {
      return (
        <>
          <LoginPage
            onLogin={handleLogin}
            onLoginWithGoogle={handleGoogleAuth}
            onNavigateToSignup={() => setCurrentPage("signup")}
          />
          <Toaster />
        </>
      );
    }
    return (
      <>
        <SignupPage
          onSignup={handleSignup}
          onSignupWithGoogle={handleGoogleAuth}
          onNavigateToLogin={() => setCurrentPage("login")}
        />
        <Toaster />
      </>
    );
  }

  // Show submit news page
  if (appPage === "submit") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Newspaper className="h-6 w-6 text-indigo-600" />
              <div>
                <h1 className="text-xl">Local News Hub</h1>
                <p className="text-sm text-gray-600">Logged in as {user.email}</p>
              </div>
            </div>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
        <SubmitNewsPage
          onSubmit={handleSubmitNews}
          onBack={() => setAppPage("feed")}
          userCountry={user.country}
        />
        <Toaster />
      </div>
    );
  }

  // Show news feed (main user view)
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-indigo-600" />
            <div>
              <h1 className="text-xl">Local News Hub</h1>
              <p className="text-sm text-gray-600">Logged in as {user.email}</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
      <NewsFeed
        news={newsData}
        userCountry={user.country}
        onSubmitNews={() => setAppPage("submit")}
      />
      <Toaster />
    </div>
  );
}
