'use client';

import { useState, useRef } from 'react';
import { useUser, useStorage } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud, Loader2, Trash2, ShieldAlert } from 'lucide-react';
import { highestRatedProviders } from '@/lib/providers';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { useRouter } from 'next/navigation';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ref, uploadBytes, deleteObject, getDownloadURL } from 'firebase/storage';

const uniqueProviders = [...new Map(highestRatedProviders.flatMap(c => c.providers).map(p => [p.logoPath, p])).values()].sort((a, b) => a.name.localeCompare(b.name));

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
  const { user, profile, isUserLoading } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  const router = useRouter();
  
  const fetchedUrl = useStorageUrl(provider.logoPath);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const logoUrl = previewUrl || fetchedUrl;
  
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canManage = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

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
        await uploadBytes(storageRef, file, { contentType: file.type });
        
        // Fetch new URL immediately to update preview
        const newUrl = await getDownloadURL(storageRef);
        setPreviewUrl(newUrl);
        
        toast({ title: 'Upload Successful', description: `${provider.name} logo has been updated.` });
    } catch (error: any) {
        console.error("Upload error:", error);
        toast({ variant: 'destructive', title: 'Upload Failed', description: error.message || 'An unexpected error occurred.' });
    } finally {
        setIsUploading(false);
    }
  };

  const handleDelete = async () => {
      if (!user || !storage || !logoUrl) {
          toast({ variant: 'destructive', title: 'Error', description: 'No logo to delete or unauthorized.'});
          return;
      }
      if (!confirm(`Are you sure you want to delete the logo for ${provider.name}?`)) return;

      setIsDeleting(true);
      try {
          const storageRef = ref(storage, provider.logoPath);
          await deleteObject(storageRef);
          setPreviewUrl(null);
          toast({ title: 'Logo Deleted', description: `${provider.name}'s logo has been removed.` });
      } catch (error: any) {
          console.error("Delete error:", error);
          toast({ variant: 'destructive', title: 'Delete Failed', description: error.message || 'An unexpected error occurred.' });
      } finally {
          setIsDeleting(false);
      }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();
  
  const isActionInProgress = isUploading || isDeleting;
  const isDisabled = isUserLoading || isActionInProgress || !canManage;
  const showIsLoading = logoUrl === null && provider.logoPath.startsWith('companies/');

  return (
    <Card className="flex flex-col relative overflow-hidden">
      <CardHeader>
        <CardTitle className="text-lg leading-tight truncate h-10 flex items-center justify-between">
            <span className="truncate">{provider.name}</span>
            {!canManage && !isUserLoading && (
                <Tooltip>
                    <TooltipTrigger>
                        <ShieldAlert className="h-4 w-4 text-destructive flex-shrink-0"/>
                    </TooltipTrigger>
                    <TooltipContent>Admin role required</TooltipContent>
                </Tooltip>
            )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow items-center justify-center space-y-4">
        <div className="flex justify-center items-center h-24 w-full bg-muted/30 rounded-md p-2">
            {showIsLoading ? (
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
      </CardContent>
      <CardFooter className="p-4 pt-0">
         <div className="flex w-full items-center justify-center gap-2">
            <Input ref={fileInputRef} type="file" onChange={handleFileSelectAndUpload} className="hidden" accept={ALLOWED_TYPES.join(',')} disabled={isDisabled} />
            <Button onClick={triggerFileSelect} disabled={isDisabled} size="sm">
                {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                <span>Change</span>
            </Button>
            <Button onClick={handleDelete} disabled={!logoUrl || isDisabled} variant="destructive" size="icon" className="flex-shrink-0">
                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                <span className="sr-only">Delete</span>
            </Button>
         </div>
      </CardFooter>
      {isUserLoading && (
        <div className="absolute inset-0 bg-background/80 flex items-center justify-center rounded-lg z-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying permissions...</span>
            </div>
        </div>
      )}
    </Card>
  )
}

export default function CompanyLogosPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                    <Building className="h-8 w-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none">Company Logo Management</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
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
