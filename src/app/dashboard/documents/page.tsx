'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, FileText, Download, Trash2, Loader2, LogIn } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { useUser, useFirestore, useStorage } from '@/firebase';
import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject, UploadTaskSnapshot } from 'firebase/storage';
import { collection, query, where, doc, addDoc, serverTimestamp, deleteDoc, getDocs } from 'firebase/firestore';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

type FileMetadata = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string;
  storagePath: string;
  uploadedAt: { seconds: number; nanoseconds: number; } | null;
  uploaderId: string;
};

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();
  
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isLoadingFiles, setIsLoadingFiles] = useState(true);
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchFiles = useCallback(async () => {
    if (!firestore || !user) return;
    setIsLoadingFiles(true);
    try {
      const q = query(collection(firestore, 'files'), where('uploaderId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const userFiles = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FileMetadata));
      
      userFiles.sort((a, b) => {
        if (a.uploadedAt && b.uploadedAt) return b.uploadedAt.seconds - a.uploadedAt.seconds;
        if (a.uploadedAt) return -1;
        if (b.uploadedAt) return 1;
        return 0;
      });
      
      setFiles(userFiles);
    } catch (error) {
      console.error("Error fetching files:", error);
      toast({
        variant: "destructive",
        title: "Failed to load documents",
        description: "There was a problem fetching your file list.",
      });
    } finally {
      setIsLoadingFiles(false);
    }
  }, [firestore, user, toast]);

  useEffect(() => {
    if (user && firestore) {
      fetchFiles();
    }
    if (!isUserLoading && !user) {
        setIsLoadingFiles(false);
    }
  }, [user, firestore, isUserLoading, fetchFiles]);


  const handleUploadClick = () => {
    if (uploadProgress !== null) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile || !user || !storage || !firestore) {
      return;
    }

    setUploadProgress(0);

    try {
        const uniqueFileName = `${Date.now()}-${selectedFile.name}`;
        const fileStorageRef = storageRef(storage, `users/${user.uid}/${uniqueFileName}`);

        const uploadTask = uploadBytesResumable(fileStorageRef, selectedFile);

        uploadTask.on('state_changed',
          (snapshot: UploadTaskSnapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(progress);
          },
          (error) => {
            console.error("Upload Failed:", error);
            toast({
              variant: 'destructive',
              title: 'Upload Failed',
              description: `An error occurred: ${error.code}. Please check permissions and try again.`,
              duration: 9000,
            });
            setUploadProgress(null);
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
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
                  storagePath: uploadTask.snapshot.ref.fullPath,
                  uploadedAt: serverTimestamp(),
              };
              await addDoc(collection(firestore, 'files'), metadata);

              toast({
                  title: 'Upload Successful',
                  description: `"${selectedFile.name}" has been uploaded.`,
              });
              
              await fetchFiles();
            } catch (dbError) {
                 console.error("Failed to save metadata:", dbError);
                 toast({
                    variant: 'destructive',
                    title: 'Metadata Save Failed',
                    description: 'File uploaded, but failed to save record to database.',
                 });
            } finally {
                setUploadProgress(null);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
            }
          }
        );
    } catch (error) {
        console.error("Error initiating upload:", error);
        toast({
            variant: "destructive",
            title: "Upload Error",
            description: "Could not start the upload. Please try again."
        });
        setUploadProgress(null);
    }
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

      setFiles(prevFiles => prevFiles.filter(f => f.id !== file.id));

    } catch (error: any) {
      console.error("Deletion failed:", error);
      let description = "There was a problem deleting your file.";
      if (error.code === 'storage/object-not-found') {
        description = "File not found in storage, but removing database record.";
        await deleteDoc(fileDocRef).catch(() => description += " Failed to remove database record.");
        setFiles(prevFiles => prevFiles.filter(f => f.id !== file.id));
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

  const formatDateFromTimestamp = (timestamp?: { seconds: number; nanoseconds: number; } | null) => {
    if (!timestamp) return 'Just now';
    const date = new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000);
    return format(date, 'PP');
  }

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

  const isUploading = uploadProgress !== null;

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
                        "border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 flex flex-col items-center justify-center text-center transition-colors",
                        !isUploading && "cursor-pointer hover:bg-muted/50 hover:border-primary",
                        isUploading && "cursor-not-allowed bg-muted/20"
                    )}
                    onClick={handleUploadClick}
                >
                    <Upload className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">Click or drag file to this area to upload</p>
                    <p className="text-xs text-muted-foreground/70">Max file size: 10MB. Allowed types: images, PDF, DOC, XLS, TXT.</p>
                    <Input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden" 
                        onChange={handleFileChange} 
                        disabled={isUploading}
                    />
                </div>
                {isUploading && (
                    <div className="mt-4 w-full flex flex-col items-center justify-center gap-2">
                         <Progress value={uploadProgress} className="w-full" />
                         <p className="text-sm text-muted-foreground">{Math.round(uploadProgress ?? 0)}% uploaded</p>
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
                <div className="overflow-x-auto">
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
                           <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" /></TableCell></TableRow>
                        ) : files.length > 0 ? (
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
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
