const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;

interface FirebaseAuthSuccess {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
}

interface FirebaseAuthErrorResponse {
  error?: {
    message?: string;
  };
}

export const signInWithFirebaseEmailPassword = async (email: string, password: string) => {
  if (!FIREBASE_API_KEY) {
    throw new Error("Missing VITE_FIREBASE_API_KEY in .env");
  }

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true,
      }),
    }
  );

  if (!response.ok) {
    const errorData = (await response.json()) as FirebaseAuthErrorResponse;
    const code = errorData?.error?.message || "AUTH_FAILED";
    throw new Error(code);
  }

  return (await response.json()) as FirebaseAuthSuccess;
};

export const toFirebaseAuthErrorMessage = (errorCode: string) => {
  switch (errorCode) {
    case "EMAIL_NOT_FOUND":
    case "INVALID_EMAIL":
    case "INVALID_LOGIN_CREDENTIALS":
      return "Invalid email or password.";
    case "INVALID_PASSWORD":
      return "Invalid email or password.";
    case "TOO_MANY_ATTEMPTS_TRY_LATER":
      return "Too many login attempts. Try again later.";
    default:
      return errorCode || "Login failed. Please try again.";
  }
};
