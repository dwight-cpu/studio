'use client';

import { useState, useRef, useMemo } from 'react';
import { useUser, useStorage } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud, Loader2, Trash2, ShieldAlert, CheckCircle2, AlertCircle, RefreshCcw, ShieldCheck } from 'lucide-react';
import { allGeneratedServices, slugify } from '@/lib/providers';
import Image from 'next/image';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { ref, uploadBytesResumable, deleteObject, getDownloadURL } from 'firebase/storage';
import { cn } from '@/lib/utils';

// Derive unique providers from the generated services list using standardized slugification
const uniqueProviders = [...new Map(allGeneratedServices.map(s => [s.seller.name, { 
    id: s.seller.id, 
    name: s.seller.name, 
    logoPath: `companies/${slugify(s.seller.name)}/logo.png`
}])).values()].sort((a, b) => a.name.localeCompare(b.name));

const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];

interface Provider {
    id: string;
    name: string;
    logoPath: string;
}

function ProviderLogoUploader({ provider }: { provider: Provider }) {
  const { user, profile, isUserLoading } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  
  const { url: fetchedUrl, isLoading: isUrlLoading, error: urlError } = useStorageUrl(provider.logoPath);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const logoUrl = previewUrl || fetchedUrl;
  
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isUserAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  const handleFileSelectAndUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast({ variant: 'destructive', title: 'Invalid File Type', description: 'Please select a valid image file (JPEG, PNG, WEBP, SVG).' });
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast({ variant: 'destructive', title: 'File Too Large', description: `File size cannot exceed ${MAX_FILE_SIZE_MB}MB.` });
      return;
    }

    handleUpload(file);
    
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleUpload = async (file: File) => {
    if (!user || !storage) {
      toast({ variant: 'destructive', title: 'Error', description: 'Storage service unavailable.'});
      return;
    };
    
    setIsUploading(true);

    try {
        const storageRef = ref(storage, provider.logoPath);
        const uploadTask = uploadBytesResumable(storageRef, file, { contentType: file.type });

        await new Promise((resolve, reject) => {
            uploadTask.on('state_changed', 
                null, 
                (error) => reject(error), 
                () => resolve(uploadTask.snapshot)
            );
        });
        
        const newUrl = await getDownloadURL(storageRef);
        setPreviewUrl(newUrl);
        
        toast({ title: 'Sync Successful', description: `${provider.name} logo has been updated.` });
    } catch (error: any) {
        console.error("Upload error:", error);
        let msg = error.message;
        if (error.code === 'storage/unauthorized') {
            msg = 'Permissions denied. Ensure your Admin claim is active by clicking the "Verify Admin Session" button above.';
        }
        toast({ variant: 'destructive', title: 'Upload Failed', description: msg });
    } finally {
        setIsUploading(false);
    }
  };

  const handleDelete = async () => {
      if (!user || !storage) {
          toast({ variant: 'destructive', title: 'Error', description: 'Unauthorized.'});
          return;
      }
      if (!confirm(`Are you sure you want to delete the logo for ${provider.name}?`)) return;

      setIsDeleting(true);
      try {
          const storageRef = ref(storage, provider.logoPath);
          await deleteObject(storageRef);
          setPreviewUrl(null);
          toast({ title: 'Record Purged', description: `${provider.name}'s logo removed from storage.` });
      } catch (error: any) {
          console.error("Delete error:", error);
          toast({ variant: 'destructive', title: 'Delete Failed', description: error.message });
      } finally {
          setIsDeleting(false);
      }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();
  
  const isActionInProgress = isUploading || isDeleting;
  const isDisabled = isUserLoading || isActionInProgress || !isUserAdmin;

  return (
    <Card className="flex flex-col relative overflow-hidden bg-card/50 border-white/5 shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="text-sm font-black uppercase tracking-tight flex items-center justify-between gap-2">
            <span className="truncate">{provider.name}</span>
            {!isUserAdmin && !isUserLoading && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <ShieldAlert className="h-4 w-4 text-destructive flex-shrink-0 cursor-help"/>
                        </TooltipTrigger>
                        <TooltipContent>Admin permissions required</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow items-center justify-center space-y-4">
        <div className="relative flex justify-center items-center h-28 w-full bg-black/20 rounded-xl border border-white/5 overflow-hidden group">
            {isUrlLoading ? (
                 <div className="flex flex-col items-center gap-2">
                    <Loader2 className="h-6 w-6 animate-spin text-primary opacity-50" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground animate-pulse">Syncing...</span>
                 </div>
            ) : logoUrl ? (
                 <Image src={logoUrl} alt={`${provider.name} logo`} fill className="object-contain p-4 transition-transform duration-500 group-hover:scale-110" unoptimized />
            ) : (
                <div className="flex flex-col items-center text-muted-foreground opacity-30">
                    {urlError ? (
                        <>
                            <AlertCircle className="h-8 w-8 text-destructive" />
                            <span className="text-[8px] font-bold uppercase tracking-widest mt-2">Storage Error</span>
                            <Button variant="link" className="text-[8px] h-auto p-0 mt-1" onClick={() => window.location.reload()}>
                                <RefreshCcw className="h-2 w-2 mr-1" /> Retry
                            </Button>
                        </>
                    ) : (
                        <>
                            <ImageIcon className="h-8 w-8" />
                            <span className="text-[10px] font-bold uppercase tracking-widest mt-2">Zero Asset</span>
                        </>
                    )}
                </div>
            )}
            {logoUrl && !isUrlLoading && (
                <div className="absolute top-2 right-2">
                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-2">
            <Input ref={fileInputRef} type="file" onChange={handleFileSelectAndUpload} className="hidden" accept={ALLOWED_TYPES.join(',')} disabled={isDisabled} />
            <Button onClick={triggerFileSelect} disabled={isDisabled} size="sm" className="flex-1 font-black uppercase tracking-widest text-[10px] h-9">
                {isUploading ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <UploadCloud className="mr-2 h-3 w-3" />}
                Change
            </Button>
            <Button onClick={handleDelete} disabled={!logoUrl || isDisabled} variant="destructive" size="icon" className="h-9 w-9 flex-shrink-0">
                {isDeleting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
                <span className="sr-only">Delete</span>
            </Button>
      </CardFooter>
      {isUserLoading && (
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center rounded-lg z-10">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      )}
    </Card>
  )
}

export default function CompanyLogosPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [isVerifying, setIsVerifying] = useState(false);

    const handleVerifySession = async () => {
        if (!user) return;
        setIsVerifying(true);
        try {
            // Force refresh the ID token to ensure custom claims are present
            await user.getIdToken(true);
            toast({ title: "Session Verified", description: "Admin identity synced with storage provider." });
            window.location.reload(); // Reload to apply refreshed token
        } catch (e) {
            toast({ variant: 'destructive', title: "Verification Failed" });
        }
        setIsVerifying(false);
    }

    return (
        <div className="space-y-8 pb-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
                        <Building className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none mb-1">Brand Repository</h1>
                        <p className="text-muted-foreground text-sm font-semibold tracking-wide">
                            Global management of corporate identity assets for ecosystem partners.
                        </p>
                    </div>
                </div>
                <Button variant="outline" onClick={handleVerifySession} disabled={isVerifying} className="font-black uppercase tracking-widest text-[10px] h-11 px-6 border-primary/20 bg-primary/5 text-primary">
                    {isVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                    Verify Admin Session
                </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {uniqueProviders.map(provider => (
                    <ProviderLogoUploader key={provider.id} provider={provider} />
                ))}
            </div>
        </div>
    )
}
