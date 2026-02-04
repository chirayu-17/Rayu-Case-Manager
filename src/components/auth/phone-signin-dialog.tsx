'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { Loader2 } from 'lucide-react';

const phoneSchema = z.object({
  phone: z.string().min(10, 'Please enter a valid phone number with country code (e.g., +15555555555).'),
});

const codeSchema = z.object({
  code: z.string().length(6, 'Verification code must be 6 digits.'),
});

type PhoneSignInDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PhoneSignInDialog({ open, onOpenChange }: PhoneSignInDialogProps) {
  const { toast } = useToast();
  const auth = useAuth();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [confirmationResult, setConfirmationResult] = React.useState<ConfirmationResult | null>(null);

  const phoneForm = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: '',
    },
  });

  const codeForm = useForm<z.infer<typeof codeSchema>>({
    resolver: zodResolver(codeSchema),
    defaultValues: {
      code: '',
    },
  });

  // Setup reCAPTCHA
  React.useEffect(() => {
    if (!open || !auth) return;
    
    // Cleanup previous verifier if it exists
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear();
    }
    
    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': () => {
            // reCAPTCHA solved, this callback is mainly for visible reCAPTCHA
        },
        'expired-callback': () => {
            toast({ variant: "destructive", title: "reCAPTCHA Expired", description: "Please try sending the code again."});
        }
    });

    // The render() method is not necessary for an invisible reCAPTCHA,
    // as it's programmatically invoked when signInWithPhoneNumber is called.

  }, [open, auth, toast]);
  
  const handleClose = () => {
      if (isSubmitting) return;
      phoneForm.reset();
      codeForm.reset();
      setConfirmationResult(null);
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
      }
      onOpenChange(false);
  }

  async function onSendCode(values: z.infer<typeof phoneSchema>) {
    const verifier = window.recaptchaVerifier;
    if (!verifier) {
      toast({ variant: "destructive", title: "reCAPTCHA not ready", description: "Please wait a moment and try again." });
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await signInWithPhoneNumber(auth, values.phone, verifier);
      setConfirmationResult(result);
      toast({ title: "Verification Code Sent", description: `A code has been sent to ${values.phone}`});
    } catch (error: any) {
      console.error("Phone sign in error", error);
      toast({ variant: "destructive", title: "Error Sending Code", description: "Could not send verification code. Check the phone number format (e.g. +14085551234) and try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onVerifyCode(values: z.infer<typeof codeSchema>) {
    if (!confirmationResult) {
        toast({ variant: "destructive", title: "Error", description: "Please request a verification code first." });
        return;
    }
    setIsSubmitting(true);
    try {
        await confirmationResult.confirm(values.code);
        toast({ title: "Sign In Successful", description: "You are now signed in."});
        handleClose();
    } catch (error: any) {
        console.error("Code verification error", error);
        toast({ variant: "destructive", title: "Invalid Code", description: "The code you entered is incorrect. Please try again." });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Sign In with Phone</DialogTitle>
          <DialogDescription>
            {confirmationResult ? 'Enter the 6-digit code we sent to your phone.' : 'Enter your phone number to receive a verification code.'}
          </DialogDescription>
        </DialogHeader>

        {!confirmationResult ? (
          <Form {...phoneForm}>
            <form onSubmit={phoneForm.handleSubmit(onSendCode)} className="space-y-4">
              <FormField
                control={phoneForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="+15555555555" {...field} disabled={isSubmitting}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={handleClose} disabled={isSubmitting}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Send Code
                </Button>
              </DialogFooter>
            </form>
          </Form>
        ) : (
          <Form {...codeForm}>
            <form onSubmit={codeForm.handleSubmit(onVerifyCode)} className="space-y-4">
              <FormField
                control={codeForm.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <Input placeholder="123456" {...field} disabled={isSubmitting}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between sm:gap-0">
                <Button 
                    type="button" 
                    variant="link" 
                    onClick={() => {
                        setConfirmationResult(null); 
                        codeForm.reset(); 
                        phoneForm.reset();
                    }}
                    disabled={isSubmitting}
                    className="p-0 h-auto justify-start"
                >
                    Use a different number
                </Button>
                <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" onClick={handleClose} disabled={isSubmitting}>Cancel</Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Verify & Sign In
                    </Button>
                </div>
              </DialogFooter>
            </form>
          </Form>
        )}
        {/* This div is used by the invisible reCAPTCHA */}
        <div id="recaptcha-container"></div>
      </DialogContent>
    </Dialog>
  );
}
