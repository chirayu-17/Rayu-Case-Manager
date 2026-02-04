'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import {
  initiateEmailSignIn,
  initiateEmailSignUp,
  initiateGoogleSignIn,
} from '@/firebase/non-blocking-login';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { setDoc, doc } from 'firebase/firestore';
import { Phone } from 'lucide-react';
import { PhoneSignInDialog } from '@/components/auth/phone-signin-dialog';

export default function CloudWatchForm() {
  const [isTyping, setIsTyping] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [isPhoneSignInOpen, setIsPhoneSignInOpen] = useState(false);

  const loginCloudImage = PlaceHolderImages.find((p) => p.id === 'login-cloud');

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);


  useEffect(() => {
    const handleMouse = (e: MouseEvent) =>
      setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const offsetX = (cursor.x / window.innerWidth - 0.5) * 40; // bigger range
      const offsetY = (cursor.y / window.innerHeight - 0.5) * 20;
      setEyePos({ x: offsetX, y: offsetY });
    }
  }, [cursor]);

  // Blinking every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please enter both email and password.',
      });
      return;
    }
    initiateEmailSignIn(auth, signInEmail, signInPassword);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpEmail || !signUpPassword || !signUpName) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill out all fields.',
      });
      return;
    }
    initiateEmailSignUp(auth, signUpEmail, signUpPassword, signUpName);
  };

  const handleGoogleSignIn = (e: React.MouseEvent) => {
    e.preventDefault();
    initiateGoogleSignIn(auth);
  };

  const handlePhoneSignIn = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsPhoneSignInOpen(true);
  };

  if (isUserLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Loading...</p>
        </div>
    )
  }

  return (
    <>
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white/30 backdrop-blur-md rounded-xl shadow-xl p-8 flex flex-col items-center gap-6 max-w-md w-full border">
          <div className="text-center">
            <h1 className="font-headline text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              RayuSH
            </h1>
          </div>

          {/* Cartoon Face */}
          <div className="relative w-72 h-40">
            <Image
              src={
                loginCloudImage?.imageUrl ||
                'https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/cloud.jpg'
              }
              alt="cartoon"
              width={288}
              height={160}
              className="w-full h-full object-cover rounded-md"
              data-ai-hint={loginCloudImage?.imageHint}
            />

            {['left', 'right'].map((side, idx) => (
              <div
                key={side}
                className="absolute flex justify-center items-end overflow-hidden"
                style={{
                  top: 60,
                  left: idx === 0 ? 80 : 150,
                  width: 28,
                  height: isTyping
                    ? 4 // fully closed when typing password
                    : blink
                    ? 6 // temporary blink
                    : 40, // open eye
                  borderRadius: isTyping || blink ? '2px' : '50% / 60%',
                  backgroundColor: isTyping ? 'black' : 'white', // black line when typing
                  transition: 'all 0.15s ease',
                }}
              >
                {!isTyping && (
                  <div
                    className="bg-black"
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      marginBottom: 4, // pupil at bottom
                      transform: `translate(${eyePos.x}px, 0px)`,
                      transition: 'all 0.1s ease',
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="signin">
              <form
                onSubmit={handleSignIn}
                className="w-full flex flex-col gap-4 pt-4"
              >
                <div className="flex flex-col gap-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    placeholder="Password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    onFocus={() => setIsTyping(true)}
                    onBlur={() => setIsTyping(false)}
                    suppressHydrationWarning
                  />
                </div>
                <Button type="submit" className="mt-2 w-full" suppressHydrationWarning>
                  Sign In
                </Button>
              </form>
              <div className="flex items-center gap-4 my-6 text-xs text-muted-foreground uppercase">
                  <div className="flex-1 border-t"></div>
                  Or continue with
                  <div className="flex-1 border-t"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" onClick={handleGoogleSignIn} suppressHydrationWarning>
                      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4">
                          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.08-2.58 2.26-4.8 2.26-5.72 0-10.32-4.6-10.32-10.32s4.6-10.32 10.32-10.32c3.3 0 5.39 1.28 6.62 2.44l2.52-2.44C20.24.28 17.08 0 12.48 0 5.6 0 0 5.6 0 12.48s5.6 12.48 12.48 12.48c6.96 0 11.92-4.8 11.92-12.16 0-.84-.08-1.52-.2-2.24Z" fill="currentColor"/>
                      </svg>
                      Google
                  </Button>
                  <Button variant="outline" onClick={handlePhoneSignIn} suppressHydrationWarning>
                      <Phone className="mr-2 h-4 w-4" />
                      Phone
                  </Button>
              </div>
            </TabsContent>
            <TabsContent value="signup">
              <form
                onSubmit={handleSignUp}
                className="w-full flex flex-col gap-4 pt-4"
              >
                <div className="flex flex-col gap-2">
                  <Label>Name</Label>
                  <Input
                    placeholder="Your Name"
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    placeholder="Password"
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    onFocus={() => setIsTyping(true)}
                    onBlur={() => setIsTyping(false)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="items-top flex space-x-2 pt-2">
                  <Checkbox id="terms1" required/>
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="terms1"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Accept terms and conditions
                    </label>
                    <p className="text-sm text-muted-foreground">
                      You agree to our Terms of Service and Privacy Policy.
                    </p>
                  </div>
                </div>
                <Button type="submit" className="mt-2 w-full" suppressHydrationWarning>
                  Sign Up
                </Button>
              </form>
              <div className="flex items-center gap-4 my-6 text-xs text-muted-foreground uppercase">
                  <div className="flex-1 border-t"></div>
                  Or continue with
                  <div className="flex-1 border-t"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" onClick={handleGoogleSignIn} suppressHydrationWarning>
                      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4">
                          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.08-2.58 2.26-4.8 2.26-5.72 0-10.32-4.6-10.32-10.32s4.6-10.32 10.32-10.32c3.3 0 5.39 1.28 6.62 2.44l2.52-2.44C20.24.28 17.08 0 12.48 0 5.6 0 0 5.6 0 12.48s5.6 12.48 12.48 12.48c6.96 0 11.92-4.8 11.92-12.16 0-.84-.08-1.52-.2-2.24Z" fill="currentColor"/>
                      </svg>
                      Google
                  </Button>
                  <Button variant="outline" onClick={handlePhoneSignIn} suppressHydrationWarning>
                      <Phone className="mr-2 h-4 w-4" />
                      Phone
                  </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <PhoneSignInDialog open={isPhoneSignInOpen} onOpenChange={setIsPhoneSignInOpen} />
    </>
  );
}
