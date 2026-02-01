'use client';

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
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useFirestore, useUser, addDocumentNonBlocking, useCollection, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, query, where, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/datepicker';
import { CaseStatus, Client } from '@/lib/mock-data';

const caseSchema = z.object({
  clientId: z.string().min(1, 'A client must be selected'),
  offense: z.string().min(3, 'Offense description is required'),
  nextHearingDate: z.date().optional(),
});

type AddCaseDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AddCaseDialog({ open, onOpenChange }: AddCaseDialogProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch clients to populate the dropdown
  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'clients'), where('ownerId', '==', user.uid));
  }, [firestore, user]);
  const { data: clients, isLoading: isLoadingClients } = useCollection<Client>(clientsQuery);

  const form = useForm<z.infer<typeof caseSchema>>({
    resolver: zodResolver(caseSchema),
    defaultValues: {
      clientId: '',
      offense: '',
      nextHearingDate: undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof caseSchema>) {
    if (!user || !clients) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in and have clients to create a case.',
      });
      return;
    }
    
    setIsSubmitting(true);

    const selectedClient = clients.find(c => c.id === values.clientId);
    if (!selectedClient) {
        toast({ variant: 'destructive', title: 'Client not found' });
        setIsSubmitting(false);
        return;
    }

    const caseData = {
      clientId: values.clientId,
      clientAlias: `${selectedClient.firstName} ${selectedClient.lastName.charAt(0)}.`,
      offense: values.offense,
      status: CaseStatus.Open,
      ownerId: user.uid,
      createdAt: serverTimestamp(),
      nextHearingDate: values.nextHearingDate ? Timestamp.fromDate(values.nextHearingDate) : null,
    };

    const casesCollection = collection(firestore, 'cases');
    addDocumentNonBlocking(casesCollection, caseData);
    
    toast({
      title: 'Case Added',
      description: `A new case has been opened for ${selectedClient.firstName}.`,
    });

    form.reset();
    setIsSubmitting(false);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Open New Case</DialogTitle>
          <DialogDescription>
            Fill out the details to create a new case file.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="clientId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoadingClients}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={isLoadingClients ? "Loading clients..." : "Select a client"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {clients?.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.firstName} {client.lastName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="offense"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Offense / Case Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Civil dispute regarding property line..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nextHearingDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Next Hearing Date (Optional)</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || isLoadingClients}>
                {isSubmitting ? 'Saving...' : 'Create Case'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
