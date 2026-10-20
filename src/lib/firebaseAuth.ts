import { browserSessionPersistence, onAuthStateChanged, setPersistence, signInWithEmailAndPassword } from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

export const signInWithFirebaseEmailPassword = async (email: string, password: string) => {
  if (!isFirebaseConfigured) {
    throw new Error("Firebase is not configured. Add the VITE_FIREBASE_* keys to enable admin login.");
  }

  await setPersistence(auth, browserSessionPersistence);
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const idToken = await credential.user.getIdToken();

  return {
    idToken,
    email: credential.user.email || email,
  };
};

export const observeFirebaseAuth = (callback: (email: string | null) => void) => {
  if (!isFirebaseConfigured) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, (user) => callback(user?.email ?? null));
};

export const signOutFirebaseAuth = () => {
  if (!isFirebaseConfigured) return Promise.resolve();
  return auth.signOut();
};

export const toFirebaseAuthErrorMessage = (errorCode: string) => {
  switch (errorCode) {
    case "EMAIL_NOT_FOUND":
    case "INVALID_EMAIL":
    case "INVALID_LOGIN_CREDENTIALS":
    case "INVALID_CREDENTIAL":
      return "Invalid email or password.";
    case "INVALID_PASSWORD":
      return "Invalid email or password.";
    case "TOO_MANY_ATTEMPTS_TRY_LATER":
      return "Too many login attempts. Try again later.";
    default:
      return errorCode || "Login failed. Please try again.";
  }
};
