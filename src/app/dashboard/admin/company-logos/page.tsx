
'use client';

import { useState, useEffect, useRef } from 'react';
import { useStorage, useUser } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject, type UploadTaskSnapshot } from 'firebase/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud, Loader2, Trash2 } from 'lucide-react';
import { highestRatedProviders } from '@/lib/providers';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

const allProviders = highestRatedProviders.flatMap(category => category.providers);
// The issue is that a company can appear multiple times with different IDs (e.g., 'cpe-cisco', 'fw-cisco').
// We need to create a list that is unique by the company itself, not its service offerings.
// The `logoPath` is a good candidate for a unique key.
const uniqueProviders = [...new Map(allProviders.map(p => [p.logoPath, p])).values()].sort((a, b) => a.name.localeCompare(b.name));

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
  
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isLoadingLogo, setIsLoadingLogo] = useState(true);

  const [successSound, setSuccessSound] = useState<HTMLAudioElement | null>(null);
  const [errorSound, setErrorSound] = useState<HTMLAudioElement | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sounds are initialized once on the client when the component mounts
    setSuccessSound(new Audio('https://actions.google.com/sounds/v1/positive/success.ogg'));
    setErrorSound(new Audio('https://actions.google.com/sounds/v1/emergency/beeper_emergency_call.ogg'));
  }, []);

  useEffect(() => {
    let isMounted = true;
    const fetchLogoUrl = async () => {
      if (!storage || !provider.logoPath) {
        setIsLoadingLogo(false);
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
        if (isMounted) {
            if (error.code !== 'storage/object-not-found') {
                console.error(`Error fetching logo for ${provider.name}:`, error);
                toast({
                    variant: 'destructive',
                    title: 'Could not load logo',
                    description: `Failed to fetch logo for ${provider.name}.`,
                });
            }
            setLogoUrl(null);
        }
      } finally {
        if (isMounted) {
          setIsLoadingLogo(false);
        }
      }
    };

    fetchLogoUrl();
    
    return () => {
      isMounted = false;
    };
  }, [storage, provider.logoPath, provider.name, toast]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    
    if (event.target) {
        event.target.value = '';
    }

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
        toast({
            variant: 'destructive',
            title: 'Invalid File Type',
            description: `Please select a valid image file (JPEG, PNG, WEBP, SVG).`
        });
        return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
        toast({
            variant: 'destructive',
            title: 'File Too Large',
            description: `File size cannot exceed ${MAX_FILE_SIZE_MB}MB.`
        });
        return;
    }

    if (!storage || !user) {
        toast({ variant: 'destructive', title: 'Error', description: 'Cannot upload file. Please ensure you are logged in.'});
        return;
    };
    
    setIsUploading(true);
    
    const storageRef = ref(storage, provider.logoPath);
    const uploadTask = uploadBytesResumable(storageRef, file, { contentType: file.type });

    uploadTask.on('state_changed',
      (snapshot: UploadTaskSnapshot) => {
        // Can be used to update progress, but for now we just handle completion states
      },
      (error) => {
        console.error("Upload error:", error);
        toast({ variant: 'destructive', title: 'Upload Failed', description: error.message });
        errorSound?.play();
        setIsUploading(false);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          // Add a cache-busting query parameter
          const urlWithCacheBust = `${downloadURL}?t=${new Date().getTime()}`;
          setLogoUrl(urlWithCacheBust);
          toast({ title: 'Upload Successful', description: `${provider.name} logo has been updated.` });
          successSound?.play();
        } catch (error: any) {
          console.error("Get Download URL error:", error);
          toast({ variant: 'destructive', title: 'Upload Failed', description: 'Could not retrieve URL after upload.' });
          errorSound?.play();
        } finally {
          setIsUploading(false);
        }
      }
    );
  };

  const handleDelete = async () => {
      if (!storage || !user) {
          toast({ variant: 'destructive', title: 'Not authorized', description: 'You must be logged in to delete logos.'});
          return;
      }
      if (!confirm(`Are you sure you want to delete the logo for ${provider.name}?`)) {
          return;
      }

      setIsDeleting(true);
      try {
          const storageRef = ref(storage, provider.logoPath);
          await deleteObject(storageRef);
          setLogoUrl(null);
          toast({ title: 'Logo Deleted', description: `${provider.name}'s logo has been removed.` });
          successSound?.play();
      } catch (error: any) {
          if (error.code === 'storage/object-not-found') {
              setLogoUrl(null);
              toast({ title: 'No logo to delete', description: 'The logo was not found in storage.' });
          } else {
              console.error("Delete error:", error);
              toast({ variant: 'destructive', title: 'Delete Failed', description: error.message });
              errorSound?.play();
          }
      } finally {
          setIsDeleting(false);
      }
  };

  const triggerFileSelect = () => {
      fileInputRef.current?.click();
  }
  
  const isUserAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';
  const isDisabled = isUploading || isDeleting || !isUserAdmin;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{provider.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center items-center h-24 w-full bg-muted/30 rounded-md p-2">
            {isLoadingLogo ? (
                 <Skeleton className="h-full w-full" />
            ) : logoUrl ? (
                 <Image src={logoUrl} alt={`${provider.name} logo`} width={120} height={80} className="object-contain" unoptimized />
            ) : (
                <div className="flex flex-col items-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8" />
                    <span className="text-xs mt-1">No logo</span>
                </div>
            )}
        </div>
        <div className="flex gap-2">
             <Input 
                ref={fileInputRef} 
                type="file" 
                onChange={handleFileSelect} 
                className="hidden" 
                accept={ALLOWED_TYPES.join(',')} 
                disabled={isDisabled} 
            />
             <Button onClick={triggerFileSelect} disabled={isDisabled} className="flex-1">
                {isUploading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <UploadCloud className="mr-2 h-4 w-4" />
                )}
                {isUploading ? 'Uploading...' : 'Change Logo'}
             </Button>
             <Button onClick={handleDelete} disabled={!logoUrl || isDisabled} variant="destructive" size="icon" aria-label="Delete logo">
                {isDeleting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    <Trash2 className="h-4 w-4" />
                )}
             </Button>
        </div>
      </CardContent>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {uniqueProviders.map(provider => (
                    <ProviderLogoUploader key={provider.logoPath} provider={provider} />
                ))}
            </div>
        </div>
    )
}
