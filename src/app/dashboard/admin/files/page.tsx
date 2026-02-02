
'use client';

import { useState, useEffect } from 'react';
import { useStorage, useUser } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, listAll, deleteObject, UploadTaskSnapshot } from 'firebase/storage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, UploadCloud, Trash2, Download, HardDriveUpload, FolderUp } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const MAX_FILE_SIZE_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const STORAGE_PATH = 'shared_files';

interface StorageFile {
  name: string;
  url: string;
  fullPath: string;
}

export default function SharedFilesPage() {
  const { user, profile } = useUser();
  const storage = useStorage();
  const { toast } = useToast();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<StorageFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(true);

  const canManage = profile?.role === 'Admin';

  useEffect(() => {
    const fetchFiles = async () => {
      if (!storage) return;
      setIsLoadingFiles(true);
      const filesRef = ref(storage, STORAGE_PATH);
      try {
        const res = await listAll(filesRef);
        const filesWithUrls = await Promise.all(
          res.items.map(async (itemRef) => {
            const url = await getDownloadURL(itemRef);
            return { name: itemRef.name, url, fullPath: itemRef.fullPath };
          })
        );
        setUploadedFiles(filesWithUrls);
      } catch (error: any) {
        console.error("Error listing files:", error);
        toast({ 
          variant: 'destructive', 
          title: 'Failed to Load Files', 
          description: 'Could not list shared files. This may be due to a CORS policy or App Check configuration in your Firebase project.' 
        });
      } finally {
        setIsLoadingFiles(false);
      }
    };
    fetchFiles();
  }, [storage, toast]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_FILE_SIZE_BYTES) {
        toast({
            variant: 'destructive',
            title: 'File Too Large',
            description: `File size cannot exceed ${MAX_FILE_SIZE_MB}MB.`
        });
        setSelectedFile(null);
        event.target.value = ''; // Clear the input
    } else {
        setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !storage || !user) {
        if (!user) {
            toast({ variant: 'destructive', title: 'Authentication Required', description: 'You must be logged in to upload files.' });
        }
        return;
    };
    if (!canManage) {
        toast({ variant: 'destructive', title: 'Permission Denied', description: 'You do not have permission to upload files.' });
        return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, `${STORAGE_PATH}/${selectedFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile);

    uploadTask.on('state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Upload error:", error);
        toast({ 
          variant: 'destructive', 
          title: 'Upload Failed', 
          description: error.message || 'Check browser console and Firebase configuration (CORS, App Check).' 
        });
        setIsUploading(false);
        setUploadProgress(null);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setUploadedFiles(prev => [...prev, { name: selectedFile.name, url: downloadURL, fullPath: uploadTask.snapshot.ref.fullPath }].sort((a, b) => a.name.localeCompare(b.name)));
        toast({ title: 'Upload Successful', description: `${selectedFile.name} has been uploaded.` });
        setIsUploading(false);
        setUploadProgress(null);
        setSelectedFile(null);
        const input = document.getElementById('file-input') as HTMLInputElement;
        if(input) input.value = '';
      }
    );
  };

  const handleDelete = async (filePath: string) => {
    if (!storage || !user) {
        toast({ variant: 'destructive', title: 'Authentication Required', description: 'You must be logged in to delete files.' });
        return;
    }
    if (!canManage) {
        toast({ variant: 'destructive', title: 'Permission Denied', description: 'You do not have permission to delete files.' });
        return;
    }

    if (!confirm('Are you sure you want to delete this file? This action is permanent.')) return;
    
    const fileRef = ref(storage, filePath);
    try {
        await deleteObject(fileRef);
        setUploadedFiles(prev => prev.filter(f => f.fullPath !== filePath));
        toast({ title: 'File Deleted', description: 'The file has been permanently deleted.' });
    } catch (error: any) {
        console.error("Delete error:", error);
        toast({ variant: 'destructive', title: 'Delete Failed', description: error.message });
    }
  };

  return (
    <div className="space-y-8">
       <Alert variant="destructive">
        <UploadCloud className="h-4 w-4" />
        <AlertTitle>Experiencing Upload/Download Issues?</AlertTitle>
        <AlertDescription>
          If you are unable to upload or download files, please verify your Firebase Storage **CORS configuration**. This is the most common root cause for storage failures in a web app. Ensure your domain is allowed for GET and POST methods.
        </AlertDescription>
      </Alert>
      <div className="flex items-center gap-4">
        <FolderUp className="h-8 w-8 text-primary" />
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Shared File Management</h1>
            <p className="text-muted-foreground mt-1">Upload, view, and delete files accessible to your organization.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Upload New File</CardTitle>
          <CardDescription>Select a file to upload to shared storage. Max file size: {MAX_FILE_SIZE_MB}MB. Only admins can upload/delete.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input id="file-input" type="file" onChange={handleFileChange} className="max-w-xs" />
            <Button onClick={handleUpload} disabled={!selectedFile || isUploading || !canManage}>
              <UploadCloud className="mr-2 h-4 w-4" />
              {isUploading ? `Uploading...` : 'Upload File'}
            </Button>
          </div>
          {isUploading && uploadProgress !== null && (
            <div className="space-y-1">
                <Progress value={uploadProgress} />
                <p className="text-sm text-muted-foreground">{Math.round(uploadProgress)}% complete</p>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Shared Files</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingFiles ? (
                <TableRow><TableCell colSpan={2} className="h-24 text-center">Loading files...</TableCell></TableRow>
              ) : uploadedFiles.length > 0 ? (
                uploadedFiles.map((file) => (
                  <TableRow key={file.fullPath}>
                    <TableCell className="font-medium flex items-center gap-2">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        {file.name}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" asChild>
                        <a href={file.url} target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4" /></a>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(file.fullPath)} disabled={!canManage}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="h-48 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <HardDriveUpload className="h-16 w-16 text-muted-foreground/30" />
                        <h3 className="text-xl font-semibold">No Shared Files Yet</h3>
                        <p className="text-muted-foreground">Uploaded files will appear here.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
