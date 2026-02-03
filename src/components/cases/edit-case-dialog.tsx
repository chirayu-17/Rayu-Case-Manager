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
import { useFirestore, updateDocumentNonBlocking } from '@/firebase';
import { doc, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/datepicker';
import { Case, CaseStatus } from '@/lib/mock-data';
import { format } from 'date-fns';

const editCaseSchema = z.object({
  offense: z.string().min(3, 'Offense description is required'),
  status: z.nativeEnum(CaseStatus),
  nextHearingDate: z.date().optional().nullable(),
  nextHearingTime: z.string().optional(),
});

type EditCaseDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  caseItem: Case | null;
};

export function EditCaseDialog({ open, onOpenChange, caseItem }: EditCaseDialogProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof editCaseSchema>>({
    resolver: zodResolver(editCaseSchema),
  });

  React.useEffect(() => {
    if (caseItem) {
      form.reset({
        offense: caseItem.offense,
        status: caseItem.status,
        nextHearingDate: caseItem.nextHearingDate?.toDate ? caseItem.nextHearingDate.toDate() : null,
        nextHearingTime: caseItem.nextHearingDate?.toDate ? format(caseItem.nextHearingDate.toDate(), 'HH:mm') : '',
      });
    }
  }, [caseItem, form]);

  React.useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  async function onSubmit(values: z.infer<typeof editCaseSchema>) {
    if (!caseItem) return;
    
    setIsSubmitting(true);

    let combinedDateTime: Date | null = null;
    if (values.nextHearingDate) {
        combinedDateTime = new Date(values.nextHearingDate);
        combinedDateTime.setHours(0, 0, 0, 0); // Reset time part first

        if (values.nextHearingTime) {
            const [hours, minutes] = values.nextHearingTime.split(':').map(Number);
            if (!isNaN(hours) && !isNaN(minutes)) {
                combinedDateTime.setHours(hours, minutes);
            }
        }
    }
    
    // Auto-update status if a hearing date is set/cleared
    let newStatus = values.status;
    if(combinedDateTime && values.status === CaseStatus.Open) {
        newStatus = CaseStatus.HearingScheduled;
    } else if (!combinedDateTime && values.status === CaseStatus.HearingScheduled) {
        newStatus = CaseStatus.Open;
    }

    const caseDataToUpdate = {
      offense: values.offense,
      status: newStatus,
      nextHearingDate: combinedDateTime ? Timestamp.fromDate(combinedDateTime) : null,
    };
    
    const caseRef = doc(firestore, 'cases', caseItem.id);
    updateDocumentNonBlocking(caseRef, caseDataToUpdate);
    
    toast({
      title: 'Case Updated',
      description: `The case for ${caseItem.clientAlias} has been updated.`,
    });

    setIsSubmitting(false);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Edit Case</DialogTitle>
          <DialogDescription>
            Client: {caseItem?.clientAlias}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Case Status</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.values(CaseStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="nextHearingDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Hearing Date (Optional)</FormLabel>
                    <DatePicker date={field.value ?? undefined} setDate={field.onChange} />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nextHearingTime"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Hearing Time</FormLabel>
                    <FormControl>
                      <Input
                        type="time"
                        {...field}
                        value={field.value ?? ''}
                        disabled={!form.watch('nextHearingDate')}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
