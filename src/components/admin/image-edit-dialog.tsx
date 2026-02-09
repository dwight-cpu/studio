'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { updateHomepageContent } from '@/app/actions/homepage-actions';
import Image from 'next/image';

const homepageContentSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().min(1, 'Image hint is required.'),
});

type HomepageContentFormValues = z.infer<typeof homepageContentSchema>;

interface ImageEditDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    contentId: string;
    title: string;
    currentImageUrl: string;
    currentImageHint: string;
}

export function ImageEditDialog({ isOpen, onOpenChange, contentId, title, currentImageUrl, currentImageHint }: ImageEditDialogProps) {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<HomepageContentFormValues>({
        resolver: zodResolver(homepageContentSchema),
        defaultValues: {
            id: contentId,
            imageUrl: currentImageUrl,
            imageHint: currentImageHint,
        },
    });

    useEffect(() => {
        if (isOpen) {
            form.reset({
                id: contentId,
                imageUrl: currentImageUrl,
                imageHint: currentImageHint,
            });
        }
    }, [isOpen, contentId, currentImageUrl, currentImageHint, form]);

    const onSubmit = async (values: HomepageContentFormValues) => {
        setIsSubmitting(true);
        const result = await updateHomepageContent(values);
        if (result.success) {
            toast({ title: 'Success', description: `${title} has been updated.` });
            onOpenChange(false);
        } else {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        }
        setIsSubmitting(false);
    };
    
    const imageUrl = form.watch('imageUrl');

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit {title}</DialogTitle>
                    <DialogDescription>Update the URL and AI hint for this image. The page will refresh to show the change.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="relative h-40 w-full rounded-md border bg-muted overflow-hidden">
                            {imageUrl ? (
                                <Image src={imageUrl} alt={title} fill className="object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-muted-foreground">No image preview</div>
                            )}
                        </div>
                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL</FormLabel>
                                    <FormControl><Input placeholder="https://images.unsplash.com/..." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="imageHint"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image AI Hint</FormLabel>
                                    <FormControl><Input placeholder="e.g. business meeting" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
