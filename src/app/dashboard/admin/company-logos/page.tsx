'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useUser, useStorage } from '@/firebase';
import { getStorage, ref, uploadBytesResumable, getDownloadURL, deleteObject, UploadTaskSnapshot } from 'firebase/storage';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud, Loader2, Trash2 } from 'lucide-react';
import { highestRatedProviders } from '@/lib/providers';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

const uniqueProviders = [...new Map(highestRatedProviders.flatMap(c => c.providers).map(p => [p.id, p])).values()].sort((a, b) => a.name.localeCompare(b.name));

const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];

interface Provider {
    id: string;
    name: string;
    logoPath: string;
    url: string;
}

function ProviderLogoUploader({ provider }: { provider: Provider }) {
  const { user, profile } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'deleting'>('idle');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isLoadingLogo, setIsLoadingLogo] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchLogoUrl = async () => {
      if (!storage || !provider.logoPath) {
        if (isMounted) setIsLoadingLogo(false);
        return;
      }
      setIsLoadingLogo(true);
      try {
        const storageRef = ref(storage, provider.logoPath);
        const url = await getDownloadURL(storageRef);
        if (isMounted) {
          setLogoUrl(url);
        }
      } catch (error: any) {
        if (isMounted && error.code !== 'storage/object-not-found') {
          console.error(`Error fetching logo for ${provider.name}:`, error);
        }
        if (isMounted) {
            setLogoUrl(null);
        }
      } finally {
        if (isMounted) {
          setIsLoadingLogo(false);
        }
      }
    };

    fetchLogoUrl();
    
    return () => { isMounted = false; };
  }, [storage, provider.logoPath, provider.name]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleUpload = (file: File) => {
    if (!storage || !user) {
      toast({ variant: 'destructive', title: 'Error', description: 'Cannot upload file. Please ensure you are logged in.'});
      return;
    };
    
    setUploadState('uploading');
    setUploadProgress(0);
    
    const storageRef = ref(storage, provider.logoPath);
    const uploadTask = uploadBytesResumable(storageRef, file, { contentType: file.type });

    uploadTask.on('state_changed', 
        (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(progress);
        },
        (error) => {
            console.error("Upload error:", error);
            toast({ variant: 'destructive', title: 'Upload Failed', description: error.message });
            setUploadState('idle');
            setUploadProgress(0);
        },
        async () => {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            // Force browser to reload the image if the URL is the same
            const urlWithCacheBust = `${downloadURL}?t=${new Date().getTime()}`;
            setLogoUrl(urlWithCacheBust);
            toast({ title: 'Upload Successful', description: `${provider.name} logo has been updated.` });
            setUploadState('idle');
            setUploadProgress(0);
        }
    );
  };

  const handleDelete = async () => {
      if (!storage || !user) {
          toast({ variant: 'destructive', title: 'Not authorized', description: 'You must be logged in to delete logos.'});
          return;
      }
      if (!confirm(`Are you sure you want to delete the logo for ${provider.name}?`)) return;

      setUploadState('deleting');
      try {
          const storageRef = ref(storage, provider.logoPath);
          await deleteObject(storageRef);
          setLogoUrl(null);
          toast({ title: 'Logo Deleted', description: `${provider.name}'s logo has been removed.` });
      } catch (error: any) {
          if (error.code !== 'storage/object-not-found') {
              console.error("Delete error:", error);
              toast({ variant: 'destructive', title: 'Delete Failed', description: error.message });
          } else {
            setLogoUrl(null); // Already deleted or never existed
            toast({ title: 'Logo Removed', description: `Logo for ${provider.name} was not found.` });
          }
      } finally {
        setUploadState('idle');
      }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();
  
  const isUserAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';
  const isActionInProgress = uploadState === 'uploading' || uploadState === 'deleting';
  const isDisabled = isActionInProgress || !isUserAdmin;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg truncate">{provider.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow items-center space-y-4">
        <div className="flex justify-center items-center h-24 w-full bg-muted/30 rounded-md p-2">
            {isLoadingLogo ? (
                 <Skeleton className="h-full w-full" />
            ) : logoUrl ? (
                 <Image src={logoUrl} alt={`${provider.name} logo`} width={120} height={80} className="object-contain max-h-full max-w-full" unoptimized />
            ) : (
                <div className="flex flex-col items-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8" />
                    <span className="text-xs mt-1">No logo</span>
                </div>
            )}
        </div>
        {uploadState === 'uploading' && (
             <div className="w-full">
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-xs text-center text-muted-foreground mt-1">{Math.round(uploadProgress)}%</p>
             </div>
        )}
      </CardContent>
      <CardFooter className="p-2 pt-0">
        <div className="flex w-full gap-2">
             <Input ref={fileInputRef} type="file" onChange={handleFileSelect} className="hidden" accept={ALLOWED_TYPES.join(',')} disabled={isDisabled} />
             <Button onClick={triggerFileSelect} disabled={isDisabled} className="flex-1" size="sm">
                {uploadState === 'uploading' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                <span>{uploadState === 'uploading' ? `Uploading` : 'Change'}</span>
             </Button>
             <Button onClick={handleDelete} disabled={!logoUrl || isDisabled} variant="destructive" size="icon" aria-label="Delete logo">
                {uploadState === 'deleting' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
             </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export default function CompanyLogosPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Building className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Company Logo Management</h1>
                    <p className="text-muted-foreground mt-1">
                        Upload and manage logos for service providers. New logos will overwrite existing ones.
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {uniqueProviders.map(provider => (
                    <ProviderLogoUploader key={provider.id} provider={provider} />
                ))}
            </div>
        </div>
    )
}
