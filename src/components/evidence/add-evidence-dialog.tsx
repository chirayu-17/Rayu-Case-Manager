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
import { useFirestore, useStorage, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Case } from '@/lib/mock-data';
import { Progress } from '@/components/ui/progress';
import { Label } from '../ui/label';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/png',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

const evidenceSchema = z.object({
  description: z.string().min(3, 'A description is required.'),
  file: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, 'File is required.')
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ALLOWED_FILE_TYPES.includes(files?.[0]?.type),
      '.jpg, .png, .pdf, and .doc/.docx files are accepted.'
    ),
});

type AddEvidenceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  caseItem: Case;
};

export function AddEvidenceDialog({ open, onOpenChange, caseItem }: AddEvidenceDialogProps) {
  const { toast } = useToast();
  const firestore = useFirestore();
  const storage = useStorage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const form = useForm<z.infer<typeof evidenceSchema>>({
    resolver: zodResolver(evidenceSchema),
    defaultValues: {
      description: '',
      file: undefined,
    },
  });

  const fileRef = form.register('file');

  React.useEffect(() => {
    if (!open) {
      form.reset();
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  }, [open, form]);

  async function onSubmit(values: z.infer<typeof evidenceSchema>) {
    if (!caseItem) return;
    
    setIsSubmitting(true);
    setUploadProgress(10); 

    const file = values.file[0];
    const filePath = `evidence/${caseItem.ownerId}/${caseItem.id}/${Date.now()}-${file.name}`;
    const storageRef = ref(storage, filePath);

    try {
        setUploadProgress(30);
        await uploadBytes(storageRef, file);
        
        setUploadProgress(70);
        const downloadURL = await getDownloadURL(storageRef);

        setUploadProgress(90);
        const evidenceData = {
            description: values.description,
            url: downloadURL,
            filePath: filePath,
            fileName: file.name,
            fileType: file.type,
            dateAdded: serverTimestamp(),
            ownerId: caseItem.ownerId, 
        };

        const evidenceCollection = collection(firestore, 'cases', caseItem.id, 'evidence');
        addDocumentNonBlocking(evidenceCollection, evidenceData);
        
        setUploadProgress(100);
        toast({
            title: 'Evidence Added',
            description: `The file has been successfully uploaded to the case.`,
        });

        onOpenChange(false);
    } catch (error) {
        console.error("Evidence upload failed: ", error);
        toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: 'There was an error uploading your file. Please try again.',
        });
        setIsSubmitting(false);
        setUploadProgress(0);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isSubmitting && onOpenChange(isOpen)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Evidence</DialogTitle>
          <DialogDescription>
            Upload a file for case: {caseItem.clientAlias}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Security camera footage from incident..." {...field} disabled={isSubmitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="file"
              render={() => (
                <FormItem>
                  <FormLabel>File</FormLabel>
                  <FormControl>
                    <Input type="file" {...fileRef} disabled={isSubmitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {isSubmitting && (
                <div className="space-y-2">
                    <Label>{uploadProgress < 100 ? 'Uploading...' : 'Finalizing...'}</Label>
                    <Progress value={uploadProgress} />
                </div>
            )}
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Uploading...' : 'Add Evidence'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
