'use client';

import React, { useMemo, useEffect, type ReactNode } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { getRedirectResult } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const { toast } = useToast();
  const firebaseServices = useMemo(() => {
    // Initialize Firebase on the client side, once per component mount.
    return initializeFirebase();
  }, []); // Empty dependency array ensures this runs only once on mount

  // Handles the result from a redirect sign-in operation.
  useEffect(() => {
    if (firebaseServices.auth) {
      getRedirectResult(firebaseServices.auth)
        .then((result) => {
          if (result) {
            // This is the signed-in user from the redirect.
            toast({
              title: 'Sign In Successful',
              description: `Welcome back, ${result.user.displayName || result.user.email}!`,
            });
          }
        })
        .catch((error) => {
          // Handle Errors here.
          console.error("Google sign-in redirect error:", error);
          toast({
            variant: 'destructive',
            title: 'Sign-in Failed',
            description: error.message || 'Could not complete sign-in with Google.',
          });
        });
    }
  }, [firebaseServices.auth, toast]);

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
      storage={firebaseServices.storage}
    >
      {children}
    </FirebaseProvider>
  );
}
