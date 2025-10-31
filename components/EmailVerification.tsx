import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Mail, Shield, ArrowRight } from "lucide-react";

interface EmailVerificationProps {
  email: string;
  verificationCode?: string; // For testing - remove in production
  onVerify: (code: string) => Promise<void>;
  onResend?: () => void;
}

export function EmailVerification({ 
  email, 
  verificationCode, 
  onVerify, 
  onResend 
}: EmailVerificationProps) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    try {
      setIsVerifying(true);
      setError("");
      await onVerify(code);
    } catch (err: any) {
      setError(err.message || "Invalid verification code");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Verify Your Email</CardTitle>
          <CardDescription>
            We've sent a 6-digit verification code to
            <br />
            <strong className="text-gray-900">{email}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {verificationCode && (
            <Alert className="bg-yellow-50 border-yellow-200">
              <Shield className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>Testing Mode:</strong> Your code is <strong className="text-lg">{verificationCode}</strong>
                <br />
                <span className="text-xs">In production, this would be sent via email</span>
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
                className="text-center text-2xl tracking-widest"
                autoFocus
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isVerifying || code.length !== 6}
            >
              {isVerifying ? "Verifying..." : "Verify Email"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="text-center text-sm text-gray-600">
            <p>Didn't receive the code?</p>
            {onResend && (
              <Button
                variant="link"
                onClick={onResend}
                className="text-blue-600"
              >
                Resend verification code
              </Button>
            )}
          </div>

          <div className="pt-4 text-xs text-gray-500 text-center">
            <p>The verification code expires in 10 minutes</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
