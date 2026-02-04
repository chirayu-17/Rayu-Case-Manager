'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FirebaseError,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

const getAuthErrorMessage = (error: FirebaseError): string => {
    switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return 'The email or password you entered is incorrect.';
        case 'auth/email-already-in-use':
            return 'This email is already registered. Please sign in or use a different email.';
        case 'auth/weak-password':
            return 'The password is too weak. Please use a stronger password (at least 6 characters).';
        case 'auth/invalid-email':
            return 'The email address is not valid.';
        case 'auth/unauthorized-domain':
            return 'This domain is not authorized for sign-in. Please add it to your Firebase project\'s authorized domains.';
        default:
            return error.message || 'An unexpected error occurred. Please try again.';
    }
};

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  // CRITICAL: Call signInAnonymously directly. Do NOT use 'await signInAnonymously(...)'.
  signInAnonymously(authInstance).catch((error: FirebaseError) => {
    toast({
      variant: 'destructive',
      title: 'Sign-in Failed',
      description: getAuthErrorMessage(error),
    });
  });
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(
  authInstance: Auth,
  email: string,
  password: string,
  displayName: string
): void {
  // CRITICAL: Call createUserWithEmailAndPassword directly. Do NOT use 'await'.
  createUserWithEmailAndPassword(authInstance, email, password)
    .then((userCredential) => {
      if (userCredential.user) {
        // After creating the user, update their profile. Do NOT await this.
        updateProfile(userCredential.user, { displayName }).catch(
          (profileError: FirebaseError) => {
            // This is non-critical. The user is created, but the name update failed.
            console.error('Error updating display name:', profileError);
            toast({
              variant: 'destructive',
              title: 'Profile Update Failed',
              description: 'Your account was created, but we could not set your display name.',
            });
          }
        );
      }
    })
    .catch((error: FirebaseError) => {
      toast({
        variant: 'destructive',
        title: 'Sign-up Failed',
        description: getAuthErrorMessage(error),
      });
    });
}


/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  // CRITICAL: Call signInWithEmailAndPassword directly. Do NOT use 'await signInWithEmailAndPassword(...)'.
  signInWithEmailAndPassword(authInstance, email, password).catch((error: FirebaseError) => {
    toast({
      variant: 'destructive',
      title: 'Sign-in Failed',
      description: getAuthErrorMessage(error),
    });
  });
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate Google sign-in (non-blocking). */
export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  // CRITICAL: Call signInWithPopup directly. Do NOT use 'await'.
  signInWithPopup(authInstance, provider).catch((error: FirebaseError) => {
    toast({
      variant: 'destructive',
      title: 'Sign-in Failed',
      description: getAuthErrorMessage(error),
    });
  });
}
