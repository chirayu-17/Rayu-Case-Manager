'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LogOut, User, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { ChangePasswordDialog } from '@/components/settings/change-password-dialog';
import { SkyToggle } from '@/components/ui/sky-toggle';
import { Liquid } from '@/components/ui/button-1';
import type { Colors } from '@/components/ui/button-1';
import { ShimmerButton } from '@/components/ui/shimmer-button';

const COLORS: Colors = {
    color1: '#FFFFFF',
    color2: '#1E10C5',
    color3: '#9089E2',
    color4: '#FCFCFE',
    color5: '#F9F9FD',
    color6: '#B2B8E7',
    color7: '#0E2DCB',
    color8: '#0017E9',
    color9: '#4743EF',
    color10: '#7D7BF4',
    color11: '#0B06FC',
    color12: '#C5C1EA',
    color13: '#1403DE',
    color14: '#B6BAF6',
    color15: '#C1BEEB',
    color16: '#290ECB',
    color17: '#3F4CC0',
};

export default function SettingsPage() {
  const { toast } = useToast();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [isProfileButtonHovered, setIsProfileButtonHovered] = useState(false);

  const handleToggleNotifications = (checked: boolean) => {
    setNotificationsOn(checked);
    toast({
      title: `Notifications ${checked ? 'Enabled' : 'Disabled'}`,
      description: `You will ${checked ? '' : 'no longer '}receive notifications.`,
    });
  };
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/');
    } catch (error) {
      console.error("Error signing out: ", error);
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'There was an issue logging you out.',
      });
    }
  };

  const hasPasswordProvider = user?.providerData.some(
    (provider) => provider.providerId === 'password'
  );

  return (
    <AppShell>
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline">Settings</h1>
            <p className="text-muted-foreground">Manage your account and application settings.</p>
        </div>

        {/* Profile Section */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>View and edit your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
          </CardContent>
          <CardFooter className="border-t pt-6">
            <div
                className="relative inline-block sm:w-36 w-auto h-[2.7em] group dark:bg-black bg-white dark:border-white border-black border-2 rounded-lg"
                onMouseEnter={() => setIsProfileButtonHovered(true)}
                onMouseLeave={() => setIsProfileButtonHovered(false)}
            >
                <div className="absolute w-[112.81%] h-[128.57%] top-[8.57%] left-1/2 -translate-x-1/2 filter blur-[19px] opacity-70">
                    <span className="absolute inset-0 rounded-lg bg-[#d9d9d9] filter blur-[6.5px]"></span>
                    <div className="relative w-full h-full overflow-hidden rounded-lg">
                        <Liquid isHovered={isProfileButtonHovered} colors={COLORS} />
                    </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[92.23%] h-[112.85%] rounded-lg bg-[#010128] filter blur-[7.3px]"></div>
                <div className="relative w-full h-full overflow-hidden rounded-lg">
                    <span className="absolute inset-0 rounded-lg bg-[#d9d9d9]"></span>
                    <span className="absolute inset-0 rounded-lg bg-black"></span>
                    <Liquid isHovered={isProfileButtonHovered} colors={COLORS} />
                    {[1, 2, 3, 4, 5].map((i) => (
                        <span
                        key={i}
                        className={`absolute inset-0 rounded-lg border-solid border-[3px] border-gradient-to-b from-transparent to-white mix-blend-overlay filter ${i <= 2 ? 'blur-[3px]' : i === 3 ? 'blur-[5px]' : 'blur-[4px]'}`}
                        ></span>
                    ))}
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[70.8%] h-[42.85%] rounded-lg filter blur-[15px] bg-[#006]"></span>
                </div>
                <button
                    className="absolute inset-0 rounded-lg bg-transparent cursor-pointer"
                    aria-label="Go to Profile"
                    type="button"
                    onClick={() => router.push('/profile')}
                >
                    <span className="flex items-center justify-center h-full px-4 gap-2 rounded-lg text-white text-sm font-semibold tracking-wide whitespace-nowrap">
                        <User className="mr-2 h-4 w-4" />
                        Go to Profile
                    </span>
                </button>
            </div>
          </CardFooter>
        </Card>

        {/* Security Section */}
        <Card>
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your account security settings.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={() => setIsChangePasswordOpen(true)} disabled={!hasPasswordProvider || isUserLoading}>
                    <KeyRound className="mr-2 h-4 w-4" />
                    Change Password
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                    {isUserLoading 
                        ? "Loading..." 
                        : hasPasswordProvider 
                            ? "Change your account password." 
                            : "Password change is not available for your sign-in method."
                    }
                </p>
            </CardContent>
        </Card>

        {/* Notifications Section */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Manage how you receive notifications.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                    <Label htmlFor="notifications-switch" className="font-semibold">Application Notifications</Label>
                    <p className="text-sm text-muted-foreground">Enable or disable all in-app notifications.</p>
                </div>
                <Switch 
                    id="notifications-switch"
                    checked={notificationsOn}
                    onCheckedChange={handleToggleNotifications}
                />
            </div>
          </CardContent>
        </Card>

        {/* Theme Section */}
        <Card>
            <CardHeader>
                <CardTitle>Theme</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-start">
                <SkyToggle />
            </CardContent>
        </Card>

        {/* Logout Section */}
        <Card>
            <CardHeader>
                <CardTitle>Logout</CardTitle>
                <CardDescription>Securely sign out of your account.</CardDescription>
            </CardHeader>
            <CardContent>
                 <p className="text-sm text-muted-foreground">
                    Click the button below to end your session. You will be redirected to the login page.
                </p>
            </CardContent>
            <CardFooter className="border-t pt-6">
                <ShimmerButton background="hsl(var(--destructive))" onClick={handleLogout}>
                    <span className='flex items-center justify-center text-sm text-destructive-foreground'>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </span>
                </ShimmerButton>
            </CardFooter>
        </Card>
      </div>
      <ChangePasswordDialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen} />
    </AppShell>
  );
}
