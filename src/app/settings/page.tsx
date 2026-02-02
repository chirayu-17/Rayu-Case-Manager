'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTheme } from '@/components/theme-provider';
import { Moon, Sun, Monitor, LogOut, User, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { ChangePasswordDialog } from '@/components/settings/change-password-dialog';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();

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
      <div className="space-y-8 max-w-4xl mx-auto" suppressHydrationWarning>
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
            <p className="text-sm text-muted-foreground">
                Your profile information is managed on a separate page. Click the button below to go there.
            </p>
          </CardContent>
          <CardFooter className="border-t pt-6">
            <Button onClick={() => router.push('/profile')} suppressHydrationWarning>
                <User className="mr-2 h-4 w-4" />
                Go to Profile
            </Button>
          </CardFooter>
        </Card>

        {/* Security Section */}
        <Card>
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your account security settings.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={() => setIsChangePasswordOpen(true)} disabled={!hasPasswordProvider} suppressHydrationWarning>
                    <KeyRound className="mr-2 h-4 w-4" />
                    Change Password
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                    {hasPasswordProvider ? "Change your account password." : "Password change is not available for your sign-in method."}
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
                    suppressHydrationWarning
                />
            </div>
          </CardContent>
        </Card>

        {/* Appearance Section */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Select the color scheme for the application.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
              <RadioGroup 
                  value={theme} 
                  onValueChange={(value) => setTheme(value as 'light' | 'dark' | 'system')} 
                  className="grid max-w-md grid-cols-3 gap-8 pt-2"
                  suppressHydrationWarning
              >
                  <div>
                      <RadioGroupItem value="light" id="light" className="peer sr-only" />
                      <Label
                          htmlFor="light"
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                          <Sun className="mb-3 h-6 w-6" />
                          Light
                      </Label>
                  </div>
                   <div>
                      <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                      <Label
                          htmlFor="dark"
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                          <Moon className="mb-3 h-6 w-6" />
                          Dark
                      </Label>
                  </div>
                   <div>
                      <RadioGroupItem value="system" id="system" className="peer sr-only" />
                      <Label
                          htmlFor="system"
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                          <Monitor className="mb-3 h-6 w-6" />
                          System
                      </Label>
                  </div>
              </RadioGroup>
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
                <Button variant="destructive" onClick={handleLogout} suppressHydrationWarning>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </CardFooter>
        </Card>
      </div>
      <ChangePasswordDialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen} />
    </AppShell>
  );
}
