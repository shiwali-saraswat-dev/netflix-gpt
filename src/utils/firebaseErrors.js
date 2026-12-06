const FIREBASE_ERROR_KEYS = {
  "auth/email-already-in-use": "firebaseErrors.emailInUse",
  "auth/invalid-email": "validation.emailInvalid",
  "auth/weak-password": "validation.passwordWeak",
  "auth/network-request-failed": "firebaseErrors.network",
  "auth/too-many-requests": "firebaseErrors.tooManyRequests",
};

export const getFirebaseErrorKey = (code) =>
  FIREBASE_ERROR_KEYS[code] || "firebaseErrors.generic";