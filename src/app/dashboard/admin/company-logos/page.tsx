'use client';

import { useState, useEffect, useRef } from 'react';
import { useStorage, useUser } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, type UploadTaskSnapshot } from 'firebase/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud } from 'lucide-react';
import { highestRatedProviders } from '@/lib/providers';
import { useStorageUrl } from '@/hooks/use-storage-url';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

const allProviders = highestRatedProviders.flatMap(category => category.providers);
// Create a unique list of providers by their ID
const uniqueProviders = [...new Map(allProviders.map(p => [p.id, p])).values()].sort((a, b) => a.name.localeCompare(b.name));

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
  const { user } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const initialLogoUrl = useStorageUrl(provider.logoPath);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // This effect syncs our local state with the URL fetched by the hook.
    // It's primarily for the initial load. After an upload, we set the state directly.
    setLogoUrl(initialLogoUrl);
  }, [initialLogoUrl]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
        if (!ALLOWED_TYPES.includes(file.type)) {
            toast({
                variant: 'destructive',
                title: 'Invalid File Type',
                description: `Please select a valid image file (JPEG, PNG, WEBP, SVG).`
            });
            setSelectedFile(null);
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
            toast({
                variant: 'destructive',
                title: 'File Too Large',
                description: `File size cannot exceed ${MAX_FILE_SIZE_MB}MB.`
            });
            setSelectedFile(null);
            if (fileInputRef.current) fileInputRef.current.value = '';
        } else {
            setSelectedFile(file);
        }
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !storage || !user) {
        toast({ variant: 'destructive', title: 'Error', description: 'Cannot upload file. Please ensure you are logged in.'});
        return;
    };
    
    setIsUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, provider.logoPath);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile, { contentType: selectedFile.type });

    uploadTask.on('state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Upload error:", error);
        toast({ variant: 'destructive', title: 'Upload Failed', description: error.message });
        setIsUploading(false);
        setUploadProgress(null);
      },
      async () => {
        // On success, get the URL and update the state directly for instant feedback.
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setLogoUrl(downloadURL);

        toast({ title: 'Upload Successful', description: `${provider.name} logo has been updated.` });
        setIsUploading(false);
        setUploadProgress(null);
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{provider.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center items-center h-24 w-full bg-muted/30 rounded-md p-2">
            {logoUrl === null && provider.logoPath ? (
                 <Skeleton className="h-full w-full" />
            ) : logoUrl ? (
                 <Image src={logoUrl} alt={`${provider.name} logo`} width={120} height={80} className="object-contain" />
            ) : (
                <div className="flex flex-col items-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8" />
                    <span className="text-xs mt-1">No logo</span>
                </div>
            )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input ref={fileInputRef} type="file" onChange={handleFileChange} className="max-w-xs h-9" accept={ALLOWED_TYPES.join(',')} />
          <Button onClick={handleUpload} disabled={!selectedFile || isUploading || !user} size="sm">
            <UploadCloud className="mr-2 h-4 w-4" />
            {isUploading ? `Uploading...` : 'Upload'}
          </Button>
        </div>
         {isUploading && uploadProgress !== null && (
            <div className="space-y-1">
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">{Math.round(uploadProgress)}% complete</p>
            </div>
          )}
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
                    <ProviderLogoUploader key={provider.id} provider={provider} />
                ))}
            </div>
        </div>
    )
}
