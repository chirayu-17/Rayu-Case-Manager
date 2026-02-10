'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithRedirect,
  type FirebaseError,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import Lottie from 'lottie-react';

function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [animationData, setAnimationData] = useState(null);

  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    fetch("https://assets10.lottiefiles.com/packages/lf20_q0vtqaxf.json")
      .then((response) => response.json())
      .then((data) => setAnimationData(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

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
      default:
        return error.message || 'An unexpected error occurred. Please try again.';
    }
  };

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isSignUp) {
        if (password !== confirmPassword) {
          setError('Passwords do not match.');
          setIsLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        // Redirect is handled by the useEffect hook
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        // Redirect is handled by the useEffect hook
      }
    } catch (e: any) {
      setError(getAuthErrorMessage(e));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    signInWithRedirect(auth, provider);
  };

  if (isUserLoading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-white"></div>
      </div>
    );
  }

  return (
    <div className="bg-black flex items-center justify-center min-h-screen">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center border border-gray-200">
        <div className="flex justify-center mb-6">
           <svg
            xmlns="http://www.w3.org/2000/svg"
            width="128"
            height="128"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-32 h-32 text-black logo-animation object-contain"
          >
            <path d="M12 3v18" />
            <path d="M3 7h18" />
            <path d="M5 7a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0v-2a5 5 0 0 1 5-5Z" />
            <path d="M19 7a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0v-2a5 5 0 0 0-5-5Z" />
          </svg>
        </div>

        <h1 className="law-title text-3xl font-bold text-black text-center">RayuSH Case Manager</h1>
        <p className="text-gray-500 uppercase tracking-widest text-xs mb-8">Case Manager Portal</p>

        <form onSubmit={handleAuthAction} className="space-y-4">
          {isSignUp && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-md border border-black text-black bg-white focus:ring-2 focus:ring-black outline-none transition"
            />
          )}
          <input
            type="email"
            placeholder="Attorney Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md border border-black text-black bg-white focus:ring-2 focus:ring-black outline-none transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md border border-black text-black bg-white focus:ring-2 focus:ring-black outline-none transition"
          />
          {isSignUp && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-md border border-black text-black bg-white focus:ring-2 focus:ring-black outline-none transition"
            />
          )}
          
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="w-full bg-black text-white font-bold py-3 rounded-md hover:bg-gray-800 transition duration-300 h-auto" disabled={isLoading}>
            {isLoading ? 'Processing...' : (isSignUp ? 'CREATE ACCOUNT' : 'ACCESS SYSTEM')}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-300"></span></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-500">Or continue with</span></div>
        </div>

        <button onClick={handleGoogleSignIn} className="w-full border border-black text-black font-semibold py-2 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100 transition h-auto">
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5" alt="Google"/>
          Google Account
        </button>
        
        <p className="mt-8 text-sm text-gray-600">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button onClick={() => { setIsSignUp(!isSignUp); setError(''); }} className="font-semibold text-black hover:underline">
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>

        <p className="mt-8 text-xs text-gray-400">Authorized Personnel Only. © {new Date().getFullYear()} RayuSH Legal Tech.</p>
      </div>
    </div>
  );
}

export const Component = LoginPage;
