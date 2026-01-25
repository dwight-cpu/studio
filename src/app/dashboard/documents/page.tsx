'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { FileText, Download, Trash2, LogIn, Loader2, UploadCloud, HardDriveUpload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useStorage } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, listAll, deleteObject, UploadTaskSnapshot } from 'firebase/storage';
import Link from 'next/link';

const MAX_FILE_SIZE_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface StorageFile {
  name: string;
  url: string;
  fullPath: string;
}

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<StorageFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && storage) {
      fetchFiles();
    } else if (!isUserLoading) {
        setIsLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, storage, isUserLoading]);

  const fetchFiles = async () => {
    if (!storage || !user) return;
    setIsLoading(true);
    const filesRef = ref(storage, `users/${user.uid}/documents`);
    try {
      const res = await listAll(filesRef);
      const filesWithUrls = await Promise.all(
        res.items.map(async (itemRef) => {
          const url = await getDownloadURL(itemRef);
          return { name: itemRef.name, url, fullPath: itemRef.fullPath };
        })
      );
      setUploadedFiles(filesWithUrls);
    } catch (error) {
      console.error("Error listing files:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to load your files.' });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_FILE_SIZE_BYTES) {
        toast({
            variant: 'destructive',
            title: 'File Too Large',
            description: `File size cannot exceed ${MAX_FILE_SIZE_MB}MB.`
        });
        setSelectedFile(null);
        event.target.value = '';
    } else {
        setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !storage || !user) return;

    setIsUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, `users/${user.uid}/documents/${selectedFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile);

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
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setUploadedFiles(prev => [...prev, { name: selectedFile.name, url: downloadURL, fullPath: uploadTask.snapshot.ref.fullPath }]);
        toast({ title: 'Upload Successful', description: `${selectedFile.name} has been uploaded.` });
        setIsUploading(false);
        setUploadProgress(null);
        setSelectedFile(null);
        // Clear file input
        const fileInput = document.getElementById('file-input') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
      }
    );
  };

  const handleDelete = async (filePath: string) => {
    if (!storage || !user) return;
    if (!confirm('Are you sure you want to delete this file?')) return;
    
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

  if (isLoading || isUserLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col gap-8 max-w-6xl mx-auto items-center text-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <div className="mx-auto bg-muted rounded-full p-3">
                <LogIn className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardTitle className="mt-4">Authentication Required</CardTitle>
              <CardDescription>Please log in to manage your documents.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/login">Login</Link>
              </Button>
            </CardContent>
          </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
            <FileText className="h-8 w-8 text-primary" />
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Documents</h1>
                <p className="text-muted-foreground mt-1">
                    Upload and manage your project-related documents.
                </p>
            </div>
        </div>

         <Card>
            <CardHeader>
            <CardTitle>Upload New Document</CardTitle>
            <CardDescription>Select a file to upload to your secure storage. Max file size: {MAX_FILE_SIZE_MB}MB.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <Input id="file-input" type="file" onChange={handleFileChange} className="max-w-xs" />
                <Button onClick={handleUpload} disabled={!selectedFile || isUploading}>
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
                <CardTitle>My Documents</CardTitle>
                <CardDescription>
                    You have {uploadedFiles.length} documents in your private storage.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>File Name</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow><TableCell colSpan={2} className="h-24 text-center">Loading files...</TableCell></TableRow>
                        ) : uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file) => (
                                <TableRow key={file.fullPath}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                        {file.name}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="mr-2" asChild>
                                            <a href={file.url} target="_blank" rel="noopener noreferrer">
                                                <Download className="h-4 w-4" />
                                            </a>
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(file.fullPath)}>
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
                                    <h3 className="text-xl font-semibold">No Documents Found</h3>
                                    <p className="text-muted-foreground">Upload your first document to see it here.</p>
                                </div>
                            </TableCell>
                          </TableRow>
                        )}
                    </TableBody>
                </Table>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
