import { ReactNode, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  observeFirebaseAuth,
  signInWithFirebaseEmailPassword,
  signOutFirebaseAuth,
  toFirebaseAuthErrorMessage,
} from "@/lib/firebaseAuth";

const ADMIN_SESSION_KEY = "sd_admin_unlocked";
const ADMIN_EMAIL_KEY = "sd_admin_email";
const ADMIN_TOKEN_KEY = "sd_admin_token";

interface AdminShellProps {
  title: string;
  children: ReactNode;
}

const AdminShell = ({ title, children }: AdminShellProps) => {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [currentAdminEmail, setCurrentAdminEmail] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem(ADMIN_EMAIL_KEY) || "";
    setLoginEmail(savedEmail);
    const unsubscribe = observeFirebaseAuth((email) => {
      if (email) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
        sessionStorage.setItem(ADMIN_EMAIL_KEY, email);
        setIsUnlocked(true);
        setCurrentAdminEmail(email);
      } else {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        sessionStorage.removeItem(ADMIN_EMAIL_KEY);
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setIsUnlocked(false);
        setCurrentAdminEmail("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const email = loginEmail.trim();
    if (!email || !loginPassword) {
      setLoginError("Enter email and password.");
      return;
    }

    setIsAuthenticating(true);
    setLoginError("");

    try {
      const auth = await signInWithFirebaseEmailPassword(email, loginPassword);
      sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      sessionStorage.setItem(ADMIN_EMAIL_KEY, auth.email);
      sessionStorage.setItem(ADMIN_TOKEN_KEY, auth.idToken);
      setCurrentAdminEmail(auth.email);
      setLoginEmail(auth.email);
      setIsUnlocked(true);
      setLoginPassword("");
    } catch (error) {
      const message = error instanceof Error ? toFirebaseAuthErrorMessage(error.message) : "Login failed.";
      setLoginError(message);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    void signOutFirebaseAuth();
    setLoginPassword("");
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-6 space-y-4">
            <h1 className="font-heading text-2xl font-bold text-foreground">Admin Login</h1>
            <p className="text-sm text-muted-foreground">Enter your Firebase admin email and password.</p>
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void handleLogin();
                }}
              />
            </div>
            {loginError && <p className="text-sm text-destructive">{loginError}</p>}
            <div className="flex items-center gap-2">
              <Button onClick={() => void handleLogin()} disabled={isAuthenticating}>
                {isAuthenticating ? "Checking..." : "Unlock Admin"}
              </Button>
              <Link to="/">
                <Button variant="outline">Back to site</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground">
              Signed in as {currentAdminEmail || "admin"}.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/admin">
              <Button variant="outline">Dashboard</Button>
            </Link>
            <Link to="/admin/vendors/edit">
              <Button variant="outline">Edit Vendors</Button>
            </Link>
            <Link to="/admin/vendors/new">
              <Button variant="outline">Add Vendor</Button>
            </Link>
            <Link to="/admin/vendors/availability">
              <Button variant="outline">Vendor Availability</Button>
            </Link>
            <Link to="/admin/delivery-prices">
              <Button variant="outline">Delivery Prices</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
            <Link to="/">
              <Button>Back to site</Button>
            </Link>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default AdminShell;
