'use client';

import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useStorage, useUser } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, UploadTaskSnapshot } from 'firebase/storage';
import { Loader2, UploadCloud, CheckCircle2, Sparkles, Building } from 'lucide-react';
import { BrandIdentity } from '@/components/brand-identity';
import type { Service } from '@/lib/types';

interface LogoEditDialogProps {
  service: Service | null;
  onClose: () => void;
}

export function LogoEditDialog({ service, onClose }: LogoEditDialogProps) {
  const { user } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast({ variant: 'destructive', title: 'File Too Large', description: 'Logo files must be under 2MB.' });
        setSelectedFile(null);
        e.target.value = '';
      } else {
        setSelectedFile(file);
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !storage || !user || !service) return;

    setIsUploading(true);
    setProgress(1);

    const storagePath = `companies/${service.seller.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/logo.png`;
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile, { contentType: selectedFile.type });

    uploadTask.on('state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(Math.max(1, Math.round(p)));
      },
      (err) => {
        console.error("Logo upload failed:", err);
        setIsUploading(false);
        toast({ variant: 'destructive', title: 'Upload Failed', description: err.message });
      },
      async () => {
        toast({ title: 'Brand Identity Updated', description: `${service.seller.name} logo has been synchronized.` });
        setIsUploading(false);
        setSelectedFile(null);
        setProgress(0);
        onClose();
        // Force refresh the page to update all global logo instances
        window.location.reload();
      }
    );
  };

  return (
    <Dialog open={!!service} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-3xl overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 pb-0">
          <div className="bg-primary/10 p-3 rounded-2xl w-fit mb-4">
            <Building className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-black uppercase italic tracking-tight">Quick Brand Edit</DialogTitle>
          <DialogDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60 mt-1">
            Update corporate identity for <strong>{service?.seller.name}</strong>.
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 space-y-8">
          <div className="flex justify-center py-4 bg-muted/20 rounded-2xl border border-white/5 shadow-inner">
            {service && (
              <BrandIdentity 
                name={service.seller.name} 
                logoPath={service.logoPath} 
                size="lg" 
                className="h-32 w-48 shadow-2xl ring-2 ring-white/10" 
              />
            )}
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
              onClick={() => !isUploading && fileInputRef.current?.click()}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground truncate">
                {selectedFile ? selectedFile.name : "Select new high-res logo..."}
              </span>
            </div>

            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-primary flex items-center gap-2">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                    Synchronizing...
                  </span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-1.5" />
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="bg-muted/10 p-6 flex gap-3">
          <Button variant="ghost" onClick={onClose} disabled={isUploading} className="font-bold uppercase tracking-widest text-[10px]">Cancel</Button>
          <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="flex-1 h-12 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20">
            {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
            Confirm Rebrand
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
