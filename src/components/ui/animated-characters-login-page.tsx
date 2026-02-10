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
import { Eye, EyeOff, Mail, Briefcase, Loader2, Chrome } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

// Custom inline SVG for the Scales of Justice
const ScalesOfJusticeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-24 h-24 text-white/90"
  >
    {/* This is the part that will animate */}
    <g id="beam" className="animate-pendulum-swing">
      {/* Horizontal Beam */}
      <path d="M2 6h20" />
      {/* Left Pan */}
      <path d="M6 6l-4 4a4 4 0 008 0L6 6z" />
      {/* Right Pan */}
      <path d="M18 6l-4 4a4 4 0 008 0L18 6z" />
    </g>
    {/* This is the static stand */}
    <g id="stand">
      <path d="M12 6V2" />
      <path d="M12 21V8" />
      <path d="M5 21h14" />
    </g>
  </svg>
);


function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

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
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-gray-700" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 font-body bg-white">
      {/* Left Branding Section */}
      <div className="hidden lg:flex flex-col justify-between bg-[#0f172a] p-12 text-white">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <Briefcase className="w-6 h-6" />
          <span>RayuSH Legal</span>
        </div>

        <div className="flex flex-col items-center text-center">
            <ScalesOfJusticeIcon />
            <h1 className="font-headline text-4xl mt-6">RayuSH Case Manager</h1>
            <p className="text-white/70 mt-2 max-w-sm">
                Secure, efficient, and reliable case management for the modern legal professional.
            </p>
        </div>

        <div className="text-sm text-white/50">
            © {new Date().getFullYear()} RayuSH Case Manager. Secure Legal Systems.
        </div>
      </div>

      {/* Right Form Section */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="font-headline text-3xl font-bold text-gray-900">{isSignUp ? 'Create an Account' : 'Sign In'}</h2>
            <p className="text-gray-500 mt-1">{isSignUp ? 'Enter your details to get started.' : 'Welcome back, please enter your details.'}</p>
          </div>

          <form onSubmit={handleAuthAction} className="space-y-4">
            {isSignUp && (
                 <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="email" type="email" placeholder="attorney@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-10" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {isSignUp && (
                 <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input id="confirmPassword" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
            )}

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember" className="font-normal text-gray-600">Remember me</Label>
                </div>
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot password?</a>
              </div>
            )}

            {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}
            
            <Button type="submit" className="w-full h-11 bg-[#0f172a] hover:bg-[#1e293b]" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin w-5 h-5"/> : (isSignUp ? 'Create Account' : 'Sign In')}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">OR</span>
            </div>
           </div>

           <Button variant="outline" className="w-full h-11" onClick={handleGoogleSignIn} disabled={isLoading}>
                <Chrome className="w-5 h-5 mr-2" />
                Sign in with Google
           </Button>

           <p className="mt-8 text-center text-sm text-gray-600">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => {setIsSignUp(!isSignUp); setError('')}} className="font-medium text-indigo-600 hover:text-indigo-500">
                {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
           </p>
        </div>
      </div>
    </div>
  );
}

export const Component = LoginPage;
