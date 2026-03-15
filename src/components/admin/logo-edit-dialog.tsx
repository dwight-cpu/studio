'use client';

import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useStorage, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, setDoc, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { Loader2, UploadCloud, Sparkles, Building, Link as LinkIcon, CheckCircle2, Trash2, X } from 'lucide-react';
import { BrandIdentity } from '@/components/brand-identity';
import type { Service, CompanyIdentity } from '@/lib/types';
import { cn } from '@/lib/utils';
import { slugify } from '@/lib/providers';

interface LogoEditDialogProps {
  service: Service | null;
  onClose: () => void;
}

export function LogoEditDialog({ service, onClose }: LogoEditDialogProps) {
  const { user } = useUser();
  const storage = useStorage();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [pastedUrl, setPastedUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch current custom identity if it exists
  const companyId = service ? slugify(service.seller.name) : '';
  const companyDoc = useMemoFirebase(() => (firestore && companyId) ? doc(firestore, 'companies', companyId) : null, [firestore, companyId]);
  const { data: currentIdentity } = useDoc<CompanyIdentity>(companyDoc);

  useEffect(() => {
    if (currentIdentity?.customLogoUrl) {
        setPastedUrl(currentIdentity.customLogoUrl);
    } else {
        setPastedUrl('');
    }
  }, [currentIdentity]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast({ variant: 'destructive', title: 'File Too Large', description: 'Logo files must be under 2MB.' });
        setSelectedFile(null);
        if (e.target) e.target.value = '';
      } else {
          setSelectedFile(file);
          setPastedUrl(''); // Clear URL if file is chosen
      }
    }
  };

  const handleClearCustomLogo = async () => {
      if (!firestore || !service) return;
      if (!confirm(`Purge custom branding for ${service.seller.name} and return to system defaults?`)) return;

      setIsSyncing(true);
      try {
          await deleteDoc(doc(firestore, 'companies', companyId));
          setPastedUrl('');
          setSelectedFile(null);
          toast({ title: 'Identity Purged', description: 'Restored global platform defaults.' });
          onClose();
      } catch (err: any) {
          toast({ variant: 'destructive', title: 'Purge Failed', description: err.message });
      } finally {
          setIsSyncing(false);
      }
  };

  const handleSave = async () => {
    if (!firestore || !user || !service) return;

    setIsSyncing(true);
    const companyRef = doc(firestore, 'companies', companyId);

    try {
        let finalLogoUrl = pastedUrl;

        // 1. If file selected, upload to storage first
        if (selectedFile && storage) {
            const storagePath = `companies/${companyId}/logo.png`;
            const storageRef = ref(storage, storagePath);
            await uploadBytes(storageRef, selectedFile, { contentType: selectedFile.type });
            finalLogoUrl = await getDownloadURL(storageRef);
        }

        // 2. Register in the Global Identity Ledger (Firestore)
        // We explicitly set customLogoUrl to null if it's being cleared to allow deletion
        await setDoc(companyRef, {
            id: companyId,
            name: service.seller.name,
            customLogoUrl: finalLogoUrl || null,
            updatedAt: serverTimestamp(),
        }, { merge: true });

        toast({ title: 'Brand Identity Updated', description: `${service.seller.name} identity has been synchronized globally.` });
        setIsSyncing(false);
        setSelectedFile(null);
        onClose();
    } catch (err: any) {
        console.error("Branding sync failed:", err);
        setIsSyncing(false);
        toast({ variant: 'destructive', title: 'Sync Failed', description: err.message });
    }
  };

  return (
    <Dialog open={!!service} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-[2rem] overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 pb-0">
          <div className="bg-primary/10 p-3 rounded-2xl w-fit mb-4">
            <Building className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-black uppercase italic tracking-tight text-foreground">Corporate Identity Sync</DialogTitle>
          <DialogDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60 mt-1">
            Update branding for <strong>{service?.seller.name}</strong> from any public source.
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 space-y-8">
          <div className="flex flex-col items-center gap-4 py-6 bg-muted/20 rounded-[2rem] border border-white/5 shadow-inner">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">Live Preview</span>
            {service && (
              <BrandIdentity 
                name={service.seller.name} 
                logoUrl={pastedUrl || undefined}
                logoPath={!pastedUrl ? service.logoPath : undefined}
                size="lg" 
                className="h-32 w-48 shadow-2xl ring-2 ring-white/10" 
              />
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <LinkIcon className="h-3 w-3" />
                        Logo Address (LinkedIn / Corporate Website)
                    </Label>
                    {pastedUrl && (
                        <button onClick={() => setPastedUrl('')} className="text-[9px] font-bold text-destructive flex items-center gap-1 uppercase hover:underline">
                            <X className="h-2.5 w-2.5" /> Clear Input
                        </button>
                    )}
                </div>
                <Input 
                    placeholder="Right-click logo and 'Copy Image Address'..." 
                    className="h-12 bg-white ring-1 ring-border font-medium"
                    value={pastedUrl}
                    onChange={(e) => {
                        setPastedUrl(e.target.value);
                        setSelectedFile(null);
                    }}
                />
                <p className="text-[9px] text-muted-foreground font-medium italic leading-relaxed">
                    Paste a direct image URL from any site. We will automatically fit it to the ecosystem slots.
                </p>
            </div>

            <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-muted-foreground/10"></div></div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                    <span className="bg-card px-3 text-muted-foreground/40">Or upload local asset</span>
                </div>
            </div>

            <div className="space-y-4">
                <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/png,image/jpeg,image/webp,image/svg+xml" 
                />
                <div 
                className={cn(
                    "h-14 flex items-center px-6 rounded-2xl border-2 border-dashed transition-all",
                    selectedFile ? "border-primary/40 bg-primary/5" : "border-white/10 bg-muted/20 hover:border-white/20 cursor-pointer"
                )}
                onClick={() => !isSyncing && fileInputRef.current?.click()}
                >
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground truncate">
                    {selectedFile ? selectedFile.name : "Select high-res image file..."}
                </span>
                </div>
            </div>

            {isSyncing && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-primary flex items-center gap-2">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                    Anchoring Identity to Ledger...
                  </span>
                </div>
                <Progress value={undefined} className="h-1.5" />
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="bg-muted/10 p-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex gap-2">
            <Button variant="ghost" onClick={onClose} disabled={isSyncing} className="font-bold uppercase tracking-widest text-[10px]">Cancel</Button>
            {currentIdentity?.customLogoUrl && (
                <Button variant="ghost" onClick={handleClearCustomLogo} disabled={isSyncing} className="text-destructive hover:bg-destructive/5 font-bold uppercase tracking-widest text-[10px]">
                    <Trash2 className="mr-2 h-3.5 w-3.5" /> Purge Custom
                </Button>
            )}
          </div>
          <Button onClick={handleSave} disabled={(!selectedFile && !pastedUrl && !currentIdentity?.customLogoUrl) || isSyncing} className="flex-1 h-12 font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20">
            {isSyncing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
            Confirm Global Sync
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
