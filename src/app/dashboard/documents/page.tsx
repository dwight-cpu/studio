'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { FileText, Download, Trash2, LogIn, Loader2, UploadCloud, HardDriveUpload, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useStorage, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject, type UploadTaskSnapshot } from 'firebase/storage';
import { doc, setDoc, collection, serverTimestamp, deleteDoc } from 'firebase/firestore';
import Link from 'next/link';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Document } from '@/lib/types';
import { format } from 'date-fns';

const MAX_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_MB * 1024 * 1024;

// from user's code
function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // --- Data Fetching ---
  const documentsCollection = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'documents');
  }, [firestore, user]);

  const { data: uploadedFiles, isLoading: isLoadingFiles, error: filesError } = useCollection<Document>(documentsCollection);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
          toast({
              variant: 'destructive',
              title: 'File Too Large',
              description: `File size cannot exceed ${MAX_MB}MB.`
          });
          setSelectedFile(null);
          event.target.value = '';
      } else {
          setSelectedFile(file);
      }
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !storage || !user || !firestore) {
      toast({ variant: 'destructive', title: 'Error', description: 'User or Firebase services not available.'});
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const uploadId = crypto.randomUUID();
    const cleanName = safeFileName(selectedFile.name);
    const storagePath = `users/${user.uid}/documents/${uploadId}/${cleanName}`;
    const storageRef = ref(storage, storagePath);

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
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        const docRef = doc(firestore, "users", user.uid, "documents", uploadId);
        
        const dataToSave = {
            uploadId,
            ownerUid: user.uid,
            storagePath,
            downloadURL,
            originalName: selectedFile.name,
            fileName: cleanName,
            contentType: selectedFile.type,
            sizeBytes: selectedFile.size,
            createdAt: serverTimestamp(),
        };

        setDoc(docRef, dataToSave).catch((serverError) => {
            console.error("Firestore write failed:", serverError);
            const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: 'create',
                requestResourceData: dataToSave
            });
            errorEmitter.emit('permission-error', permissionError);
        });

        toast({ title: 'Upload Successful', description: `${selectedFile.name} has been uploaded.` });
        setIsUploading(false);
        setUploadProgress(null);
        setSelectedFile(null);
        const fileInput = document.getElementById('file-input') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
      }
    );
  };

  const handleDelete = async (document: Document) => {
    if (!firestore || !storage || !user) {
      toast({ variant: 'destructive', title: 'Error', description: 'User or Firebase services not available.'});
      return;
    };
    if (!confirm(`Are you sure you want to delete "${document.originalName}"?`)) return;
    
    // Delete file from Storage
    const fileRef = ref(storage, document.storagePath);
    try {
      await deleteObject(fileRef);
    } catch (error: any) {
        console.error("Storage Delete error:", error);
        toast({ variant: 'destructive', title: 'Storage Delete Failed', description: error.message });
        // Still try to delete firestore doc
    }

    // Delete doc from Firestore
    const docRef = doc(firestore, 'users', user.uid, 'documents', document.id);
    deleteDoc(docRef).catch((serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
    });
    
    toast({ title: 'File Deleted', description: 'The deletion request has been initiated.' });
  };

  if (isUserLoading) {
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

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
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
            <CardDescription>Select a file to upload to your secure storage. Max file size: {MAX_MB}MB.</CardDescription>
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
                    You have {uploadedFiles?.length || 0} documents in your private storage.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>File Name</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Uploaded</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoadingFiles ? (
                            <TableRow><TableCell colSpan={4} className="h-24 text-center">Loading files...</TableCell></TableRow>
                        ) : filesError ? (
                             <TableRow><TableCell colSpan={4} className="h-24 text-center text-destructive">
                                <div className="flex flex-col items-center gap-2">
                                    <AlertCircle />
                                    <span>Error loading documents: {filesError.message}</span>
                                </div>
                             </TableCell></TableRow>
                        ) : uploadedFiles && uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file) => (
                                <TableRow key={file.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                        {file.originalName}
                                    </TableCell>
                                    <TableCell>{formatBytes(file.sizeBytes)}</TableCell>
                                    <TableCell>{file.createdAt ? format(file.createdAt.toDate(), 'PP') : 'N/A'}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="mr-2" asChild>
                                            <a href={file.downloadURL} target="_blank" rel="noopener noreferrer">
                                                <Download className="h-4 w-4" />
                                            </a>
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(file)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="h-48 text-center">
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
