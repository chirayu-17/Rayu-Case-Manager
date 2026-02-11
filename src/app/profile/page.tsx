'use client';

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useAuth, useUser } from '@/firebase';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateProfile } from 'firebase/auth';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera } from 'lucide-react';

export default function ProfilePage() {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newAvatar, setNewAvatar] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
        setNewDisplayName(user.displayName || '');
    }
  }, [user]);

  const getInitials = (email?: string | null) => {
    if (!email) return 'U';
    return email.charAt(0).toUpperCase();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024) { // 100KB limit
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please select an image smaller than 100KB.',
        });
        setNewAvatar(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setNewAvatar(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async () => {
    if (!auth.currentUser) return;
    
    const profileUpdates: { displayName?: string; photoURL?: string } = {};

    if (newDisplayName && newDisplayName !== (user?.displayName || '')) {
      profileUpdates.displayName = newDisplayName;
    }
    if (newAvatar) {
      profileUpdates.photoURL = newAvatar;
    }

    if (Object.keys(profileUpdates).length === 0) {
      toast({
        description: "No changes to save.",
      });
      return;
    }

    setIsUpdating(true);
    try {
      await updateProfile(auth.currentUser, profileUpdates);
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error.message || 'Could not update your profile.',
      });
    } finally {
      setIsUpdating(false);
      setNewAvatar(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const currentPhotoURL = newAvatar || user?.photoURL;
  const hasChanges = newAvatar !== null || newDisplayName !== (user?.displayName || '');

  return (
    <AppShell>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {isUserLoading ? (
            <div className="flex items-center space-x-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={currentPhotoURL || undefined} />
                  <AvatarFallback className="text-3xl">
                    {getInitials(user?.email)}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  className="absolute bottom-0 right-0 rounded-full"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4" />
                  <span className="sr-only">Change picture</span>
                </Button>
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold">{user?.displayName || 'User'}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input 
                    id="displayName" 
                    type="text"
                    value={newDisplayName}
                    onChange={(e) => setNewDisplayName(e.target.value)}
                    disabled={isUserLoading}
                />
            </div>
            <div className="space-y-2">
              <Label htmlFor="picture">Change Profile Picture</Label>
              <Input 
                id="picture" 
                type="file" 
                accept="image/png, image/jpeg, image/gif"
                onChange={handleFileChange}
                ref={fileInputRef}
                className="hidden"
              />
              {newAvatar && (
                  <p className="text-sm text-muted-foreground">New profile picture selected. Click 'Save Changes' to apply.</p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t pt-6">
           <Button onClick={handleUpdateProfile} disabled={!hasChanges || isUpdating}>
            {isUpdating ? 'Saving...' : 'Save Changes'}
          </Button>
          {hasChanges && (
            <Button variant="ghost" onClick={() => {
              setNewAvatar(null);
              setNewDisplayName(user?.displayName || '');
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
            }} className="ml-2">
              Cancel
            </Button>
          )}
        </CardFooter>
      </Card>
    </AppShell>
  );
}
