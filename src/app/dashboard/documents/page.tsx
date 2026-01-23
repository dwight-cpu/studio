'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, FileText, Download, Trash2, Loader2, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { useUser, useFirestore, useStorage, useCollection, useMemoFirebase } from '@/firebase';
import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { collection, query, where, doc, addDoc, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type FileMetadata = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  storagePath: string;
  uploadedAt: { seconds: number; nanoseconds: number };
  uploaderId: string;
};

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const isFirebaseReady = !isUserLoading && !!user && !!firestore && !!storage;

  const filesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'files'), where('uploaderId', '==', user.uid));
  }, [firestore, user]);

  const { data: files, isLoading: isLoadingFiles } = useCollection<FileMetadata>(filesQuery);

  const handleUploadClick = () => {
    if (!isFirebaseReady) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    if (!isFirebaseReady || !user || !storage || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Initialization Error',
        description: 'Firebase services are not available. Please refresh and try again.',
      });
      return;
    }
    
    setIsUploading(true);
    setUploadProgress(0);

    const uniqueFileName = `${Date.now()}-${selectedFile.name}`;
    const fileStorageRef = storageRef(storage, `users/${user.uid}/documents/${uniqueFileName}`);

    const uploadTask = uploadBytesResumable(fileStorageRef, selectedFile);

    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Upload failed during transfer:", error);
        const detailedMessage = `A storage error occurred. Code: ${error.code}. This often happens due to security rule permissions. Please ensure the rules allow writes to this path: ${fileStorageRef.fullPath}. Full error: ${error.message}`;
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
          description: detailedMessage,
          duration: 9000,
        });
        setIsUploading(false);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          const metadata = {
            uploaderId: user.uid,
            fileName: selectedFile.name,
            fileType: selectedFile.type,
            fileSize: selectedFile.size,
            fileUrl: downloadURL,
            storagePath: fileStorageRef.fullPath,
            uploadedAt: serverTimestamp(),
          };

          await addDoc(collection(firestore, 'files'), metadata);

          toast({
            title: 'Upload Successful',
            description: `"${selectedFile.name}" has been uploaded and saved.`,
          });
        } catch (error: any) {
          console.error("Post-upload process failed:", error);
           toast({
              variant: 'destructive',
              title: 'Save Failed',
              description: `Database error: ${error.code || 'Unknown Error'} - ${error.message}`,
          });

          // Cleanup the orphaned file in Storage
          try {
            await deleteObject(uploadTask.snapshot.ref);
          } catch (cleanupError: any) {
             console.error("Orphaned file cleanup failed:", cleanupError);
          }
        } finally {
          setIsUploading(false);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        }
      }
    );
  };

  const handleDelete = async (file: FileMetadata) => {
    if (!firestore || !storage) return;

    if (!confirm(`Are you sure you want to delete "${file.fileName}"? This action cannot be undone.`)) {
        return;
    }

    const fileDocRef = doc(firestore, 'files', file.id);
    const fileStorageRef = storageRef(storage, file.storagePath);

    try {
      await deleteObject(fileStorageRef);
      await deleteDoc(fileDocRef);
      
      toast({
        title: 'File Deleted',
        description: `"${file.fileName}" has been permanently deleted.`,
      });
    } catch (error: any) {
      console.error("Deletion failed:", error);
      let description = "There was a problem deleting your file.";
      if (error.code === 'storage/object-not-found') {
        description = "File not found in storage, but removing database record.";
        try {
          await deleteDoc(fileDocRef);
        } catch (dbError) {
           description += " Failed to remove database record.";
        }
      } else if (error.code === 'storage/unauthorized' || error.code?.includes('permission-denied')) {
        description = "You do not have permission to delete this file.";
      }
      
      toast({
        variant: 'destructive',
        title: 'Deletion Failed',
        description: description,
      });
    }
  };
  
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  const formatDateFromTimestamp = (timestamp?: { seconds: number; nanoseconds: number; }) => {
    if (!timestamp) return '';
    const date = new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000);
    return format(date, 'PP');
  }

  const renderUploadArea = () => {
    if (isUserLoading) {
      return (
        <>
          <Loader2 className="h-12 w-12 text-muted-foreground animate-spin" />
          <p className="mt-4 text-muted-foreground">Initializing Services...</p>
        </>
      );
    }

    if (!user) {
      return (
         <>
          <LogIn className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">Please log in to upload documents.</p>
          <Button asChild className="mt-4">
            <Link href="/login">Login</Link>
          </Button>
        </>
      )
    }

    if (isFirebaseReady) {
       return (
        <>
            <Upload className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">Click or drag file to this area to upload</p>
            <p className="text-xs text-muted-foreground/70">Max file size: 10MB. Allowed types: images, PDF, DOC, XLS, TXT.</p>
        </>
       )
    }

    return (
       <>
          <Loader2 className="h-12 w-12 text-muted-foreground animate-spin" />
          <p className="mt-4 text-muted-foreground">Checking status...</p>
        </>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
            <FileText className="h-8 w-8 text-primary" />
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Document Management</h1>
                <p className="text-muted-foreground mt-1">
                    Upload, view, and manage your project-related documents securely.
                </p>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Upload New Document</CardTitle>
                <CardDescription>
                    You can upload documents such as contracts, requirements, or design mockups.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div 
                    className={cn(
                        "border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 flex flex-col items-center justify-center text-center",
                        isFirebaseReady && "cursor-pointer hover:bg-muted/50",
                        !isFirebaseReady && "cursor-not-allowed bg-muted/20"
                    )}
                    onClick={handleUploadClick}
                >
                    {renderUploadArea()}
                    <Input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden" 
                        onChange={handleFileChange} 
                        disabled={!isFirebaseReady || isUploading}
                    />
                </div>
                {isUploading && (
                    <div className="mt-4 w-full">
                      <Progress value={uploadProgress} className="w-full" />
                      <p className="text-sm text-center mt-2 text-muted-foreground">Uploading... {Math.round(uploadProgress)}%</p>
                    </div>
                )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>My Documents</CardTitle>
                <CardDescription>
                    {isLoadingFiles ? 'Loading documents...' : `You have ${files?.length || 0} documents.`}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>File Name</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Date Uploaded</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoadingFiles ? (
                           <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></TableCell></TableRow>
                        ) : files && files.length > 0 ? (
                            files.map((file) => (
                                <TableRow key={file.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                        {file.fileName}
                                    </TableCell>
                                    <TableCell>{formatBytes(file.fileSize)}</TableCell>
                                    <TableCell>{formatDateFromTimestamp(file.uploadedAt)}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="mr-2" asChild>
                                          <a href={file.fileUrl} target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4" /></a>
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
                                    <FileText className="h-16 w-16 text-muted-foreground/30" />
                                    <h3 className="text-xl font-semibold">No Documents Yet</h3>
                                    <p className="text-muted-foreground">Click the upload area above to add your first document.</p>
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
