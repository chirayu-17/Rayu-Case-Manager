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
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const GavelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-1/2 h-1/2 text-white">
        <path d="m14 13-4.25 4.25a2.12 2.12 0 0 1-3 0 2.12 2.12 0 0 1 0-3L11 9.5"/>
        <path d="m16.5 16.5 3-3"/>
        <path d="m3 21 6-6"/><path d="M15 6 9 12"/>
        <path d="m21 3-6 6"/>
        <path d="M9 3h6v6h-6z"/>
    </svg>
);

const ScalesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-1/2 h-1/2 text-white">
        <path d="M12 22V6" />
        <path d="M4 6h16" />
        <path d="M4 6l-4 4a4 4 0 0 0 8 0L4 6z" />
        <path d="M20 6l-4 4a4 4 0 0 0 8 0L20 6z" />
    </svg>
)

const CombinedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64" fill="white">
    <path d="M52.2,28.8H43.4L32,40.2l-5.6-5.6h-5.9l5.6,5.6l-5.6,5.6h5.9l5.6-5.6l11.4,11.4H11.8V28.8H3.1v31.3h49.1V28.8z"/>
    <path d="M44.4,16.4l-3.3,3.3l7.9,7.9l3.3-3.3c1.6-1.6,1.6-4.1,0-5.7l-2.2-2.2C48.5,14.8,45.9,14.8,44.4,16.4z"/>
    <path d="M43.1,20.9l-22.3,22.3l-2.2,2.2c-0.8,0.8-0.8,2,0,2.8l3.3,3.3c0.8,0.8,2,0.8,2.8,0l2.2-2.2L51,27.1L43.1,20.9z"/>
    <path d="M60.9,3.1L51.3,12l3.8,4.7l9.6-8.9L60.9,3.1z"/>
    <path d="M23.9,21.7c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S28.3,21.7,23.9,21.7z M23.9,8.9c-2.7,0-4.9,2.2-4.9,4.9s2.2,4.9,4.9,4.9s4.9-2.2,4.9-4.9S26.5,8.9,23.9,8.9z"/>
    <path d="M9.4,21.7c-4.4,0-8-3.6-8-8s3.6-8,8-8s8,3.6,8,8S13.8,21.7,9.4,21.7z M9.4,8.9c-2.7,0-4.9,2.2-4.9,4.9s2.2,4.9,4.9,4.9s4.9-2.2,4.9-4.9S12,8.9,9.4,8.9z"/>
    <path d="M3.1,26.6h12.5V23H3.1V26.6z M16.8,23v3.7h14.7V23H16.8z"/>
  </svg>
);


function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const courthouseBg = PlaceHolderImages.find(p => p.id === 'login-courthouse-bg');
  const documentBg = PlaceHolderImages.find(p => p.id === 'login-document-bg');

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    const timerId = setInterval(() => {
      const now = new Date();
      const formattedTime = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
      setCurrentTime(formattedTime.replace(' at ', ', '));
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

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
        if (!name) {
          setError('Please enter your full name.');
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
        <Loader2 className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-black font-body overflow-hidden">
        {/* Background Images */}
        {courthouseBg && (
            <Image
                src={courthouseBg.imageUrl}
                alt="Courthouse Background"
                layout="fill"
                objectFit="cover"
                quality={80}
                className="opacity-40 filter blur-sm"
                data-ai-hint={courthouseBg.imageHint}
            />
        )}
        {documentBg && (
             <Image
                src={documentBg.imageUrl}
                alt="Document Background"
                layout="fill"
                objectFit="cover"
                quality={70}
                className="opacity-20 filter blur-sm mix-blend-screen"
                data-ai-hint={documentBg.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/30" />


      {/* Login Card */}
      <div className="relative bg-white p-8 rounded-lg shadow-2xl w-full max-w-sm z-10">
        <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center">
                <CombinedIcon />
            </div>
        </div>

        <h1 className="text-center text-2xl font-semibold text-gray-800 mb-6">
          RayuSH Case Manager
        </h1>

        <form onSubmit={handleAuthAction} className="space-y-4">
            {isSignUp && (
                 <div className="space-y-1">
                    <Label htmlFor="name" className="text-sm font-medium text-gray-600">Full Name</Label>
                    <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
            )}
            <div className="space-y-1">
                <Label htmlFor="email" className="text-sm font-medium text-gray-600">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="space-y-1">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            
            {!isSignUp && (
                 <div className="text-right text-sm">
                    <a href="#" className="font-medium text-gray-600 hover:text-black">Forgot Password?</a>
                </div>
            )}


            {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}
            
             <div className="flex items-center justify-between gap-4 pt-2">
                {!isSignUp && (
                    <div className="flex items-center gap-2">
                        <Checkbox id="remember" />
                        <Label htmlFor="remember" className="font-normal text-gray-600">Remember Me</Label>
                    </div>
                )}
                <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white font-semibold" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin w-5 h-5"/> : (isSignUp ? 'Request Access' : 'LOGIN')}
                </Button>
            </div>
        </form>
        
        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">or</span>
            </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading}>
            <svg className="w-5 h-5 mr-2" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg">
                <path d="M533.5 278.4c0-18.5-1.5-37.1-4.7-55.3H272.1v104.8h147c-6.1 33.8-25.7 63.7-54.4 82.7v68h87.7c51.5-47.4 81.1-117.4 81.1-200.2z" fill="#4285f4"/>
                <path d="M272.1 544.3c73.4 0 135.3-24.1 180.4-65.7l-87.7-68c-24.4 16.6-55.9 26-92.6 26-71 0-131.2-47.9-152.8-112.3H28.9v70.1c46.2 91.9 140.3 149.9 243.2 149.9z" fill="#34a853"/>
                <path d="M119.3 324.3c-11.4-33.8-11.4-70.4 0-104.2V150H28.9c-38.6 76.9-38.6 167.5 0 244.4l90.4-70.1z" fill="#fbbc04"/>
                <path d="M272.1 107.7c38.8-.6 76.3 14 104.4 40.8l77.7-77.7C405 24.6 339.7-.8 272.1 0 169.2 0 75.1 58 28.9 150l90.4 70.1c21.5-64.5 81.8-112.4 152.8-112.4z" fill="#ea4335"/>
            </svg>
            Sign in with Google
        </Button>
        
        <p className="mt-8 text-center text-sm text-gray-500">
          <button onClick={() => {setIsSignUp(!isSignUp); setError('')}} className="font-medium text-black hover:underline">
              {isSignUp ? 'Back to Login' : 'Request Access'}
          </button>
        </p>

      </div>
      {currentTime && (
        <div className="absolute bottom-4 right-4 text-white/50 text-xs font-mono z-10">
          {currentTime}
        </div>
      )}
    </div>
  );
}

export const Component = LoginPage;
