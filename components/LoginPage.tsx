import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { CountrySelector } from "./CountrySelector";
import { Newspaper, Mail, Lock } from "lucide-react";

interface LoginPageProps {
  onLogin: (email: string, password: string, role: "user" | "admin", country: string) => void;
  onLoginWithGoogle?: (country: string) => void;
  onNavigateToSignup: () => void;
}

export function LoginPage({ onLogin, onLoginWithGoogle, onNavigateToSignup }: LoginPageProps) {
  // Determine role based on URL
  const isAdminPortal = window.location.pathname.includes("/admin") || 
                        window.location.search.includes("admin=true");
  const role = isAdminPortal ? "admin" : "user";
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("US");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password, role, country);
  };

  const handleGoogleLogin = () => {
    if (onLoginWithGoogle) {
      onLoginWithGoogle(country);
    }
  };

  return (
    <div className={`min-h-screen ${isAdminPortal ? 'bg-gradient-to-br from-rose-50 to-red-100' : 'bg-gradient-to-br from-blue-50 to-indigo-100'} flex items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Newspaper className={`h-8 w-8 ${isAdminPortal ? 'text-rose-600' : 'text-indigo-600'}`} />
            <h1 className="text-3xl">{isAdminPortal ? 'Admin Portal' : 'Local News Hub'}</h1>
          </div>
          <p className="text-gray-600">
            {isAdminPortal ? 'Administrative access for news moderation' : 'Stay informed about what matters in your area'}
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Sign In{isAdminPortal ? ' as Admin' : ''}</CardTitle>
            <CardDescription>
              {isAdminPortal ? 'Enter your admin credentials' : 'Enter your credentials to continue'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">
                  {isAdminPortal ? "Assigned Country" : "Country"}
                </Label>
                <CountrySelector value={country} onChange={setCountry} />
              </div>

              {isAdminPortal && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <p className="text-sm text-amber-800">
                    Admin access is restricted to assigned country only
                  </p>
                </div>
              )}

              <Button type="submit" className="w-full mt-4">
                <Mail className="mr-2 h-4 w-4" />
                {isAdminPortal ? 'Sign In as Admin' : 'Sign In with Email'}
              </Button>
              
              {!isAdminPortal && onLoginWithGoogle && (
                <>
                  <div className="relative my-4">
                    <Separator />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-500">
                      OR
                    </span>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                  >
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Continue with Google
                  </Button>
                  
                  <div className="mt-4 text-center text-sm">
                    <span className="text-gray-600">Don't have an account? </span>
                    <button
                      type="button"
                      onClick={onNavigateToSignup}
                      className="text-indigo-600 hover:underline"
                    >
                      Sign up
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="mt-6 text-center">
              <button className={`text-sm ${isAdminPortal ? 'text-rose-600' : 'text-indigo-600'} hover:underline`}>
                Forgot password?
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}