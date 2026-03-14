'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc, serverTimestamp, collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  role: z.enum(['Admin', 'Seller', 'Buyer', 'Support'], {
    required_error: 'Please select a role.',
  }),
});

type InviteUserFormValues = z.infer<typeof formSchema>;
const roles = ['Admin', 'Seller', 'Buyer', 'Support'] as const;

interface InviteUserDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteUserDialog({ isOpen, onOpenChange }: InviteUserDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'checking' | 'anchoring'>('idle');
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<InviteUserFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        email: '',
    }
  });

  async function onSubmit(values: InviteUserFormValues) {
    if (!firestore) return;
    
    setIsSubmitting(true);
    setStatus('checking');

    try {
      const cleanEmail = values.email.toLowerCase();
      
      // 1. Check if user already exists in profiles
      const usersRef = collection(firestore, 'users');
      const q = query(usersRef, where('email', '==', cleanEmail), limit(1));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        toast({
          variant: 'destructive',
          title: 'Identity Collision',
          description: 'A professional profile with this email already exists in the directory.',
        });
        setIsSubmitting(false);
        setStatus('idle');
        return;
      }

      setStatus('anchoring');

      // 2. Register invitation in ledger
      const invitationId = cleanEmail.replace(/[^a-z0-9]+/g, '-');
      const invitationRef = doc(firestore, 'invitations', invitationId);
      
      const invitationData = {
        id: invitationId,
        email: cleanEmail,
        role: values.role,
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      await setDoc(invitationRef, invitationData, { merge: true });

      toast({
        title: 'Invitation Anchored',
        description: `Identity intent for ${values.email} has been registered as ${values.role}.`,
      });
      
      form.reset({ email: '', role: undefined });
      onOpenChange(false);
    } catch (error: any) {
      console.error("Invitation failure:", error);
      
      // Emit contextual error if it's a permission issue
      if (error.code === 'permission-denied') {
          errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: 'invitations',
              operation: 'create',
              requestResourceData: values
          }));
      } else {
          toast({
            variant: 'destructive',
            title: 'Registry Error',
            description: error.message || 'Failed to anchor invitation to ledger.',
          });
      }
    } finally {
      setIsSubmitting(false);
      setStatus('idle');
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-[2rem] border-none shadow-2xl overflow-hidden">
        <DialogHeader className="pt-4">
          <div className="bg-primary/10 p-3 rounded-2xl w-fit mb-4">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-black uppercase italic tracking-tight">Invite New Partner</DialogTitle>
          <DialogDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60 mt-1">
            Register authorized identity intent in the ecosystem ledger.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Professional Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                        <Input placeholder="name@company.com" className="h-12 pl-10 bg-muted/20 border-none ring-1 ring-white/10 focus-visible:ring-primary font-medium" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage className="text-[10px] font-bold" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Authorized Role</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold">
                        <SelectValue placeholder="Select access level..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-xl">
                      {roles.map((role) => (
                        <SelectItem key={role} value={role} className="text-xs font-bold uppercase tracking-wider py-2.5">
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-[10px] font-bold" />
                </FormItem>
              )}
            />

            {isSubmitting && (
                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                        <span className="text-primary flex items-center gap-2">
                            <Sparkles className="h-3 w-3 animate-pulse" />
                            {status === 'checking' ? 'Checking Directory Conflicts...' : 'Anchoring Intent to Ledger...'}
                        </span>
                    </div>
                    <Progress value={undefined} className="h-1.5" />
                </div>
            )}

            <DialogFooter className="pt-4 gap-3">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="font-bold uppercase tracking-widest text-[10px]">
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1 font-black uppercase tracking-widest text-[10px] h-12 shadow-xl shadow-primary/20">
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                Dispatch Invitation
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
