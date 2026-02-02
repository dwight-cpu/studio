
'use client';

import { useState, useRef } from 'react';
import { useStorage, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject, type UploadTaskSnapshot } from 'firebase/storage';
import { collection, doc, setDoc, deleteDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, UploadCloud, Trash2, Download, HardDriveUpload, FolderUp, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { format } from 'date-fns';
import type { Document as SharedFileDocument } from '@/lib/types';

const MAX_FILE_SIZE_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const STORAGE_PATH = 'shared_files';
const COLLECTION_PATH = 'sharedFiles';

export default function SharedFilesPage() {
  const { user, profile } = useUser();
  const storage = useStorage();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canManage = profile?.role === 'Admin';

  const sharedFilesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, COLLECTION_PATH), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: uploadedFiles, isLoading: isLoadingFiles, error: filesError } = useCollection<SharedFileDocument>(sharedFilesCollection);

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const safeFileName = (name: string) => {
    return name.replace(/[^a-zA-Z0-9._-]/g, "_");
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
        if (fileInputRef.current) fileInputRef.current.value = '';
    } else {
        setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !storage || !firestore || !user || !canManage) {
      toast({ variant: 'destructive', title: 'Permission Denied', description: 'You must be an admin and logged in to upload files.' });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    
    const uploadId = doc(collection(firestore, '_')).id;
    const cleanName = safeFileName(selectedFile.name);
    const storagePath = `${STORAGE_PATH}/${uploadId}/${cleanName}`;
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile, { contentType: selectedFile.type });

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
        const docRef = doc(firestore, COLLECTION_PATH, uploadId);

        const fileMetadata: Omit<SharedFileDocument, 'id'> = {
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

        await setDoc(docRef, fileMetadata);
        
        toast({ title: 'Upload Successful', description: `${selectedFile.name} has been uploaded.` });
        setIsUploading(false);
        setUploadProgress(null);
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    );
  };

  const handleDelete = async (file: SharedFileDocument) => {
    if (!firestore || !storage || !canManage) {
      toast({ variant: 'destructive', title: 'Permission Denied', description: 'You do not have permission to delete files.' });
      return;
    }

    if (!confirm(`Are you sure you want to delete "${file.originalName}"? This action is permanent.`)) return;
    
    try {
        const fileRef = ref(storage, file.storagePath);
        await deleteObject(fileRef);
    } catch (error: any) {
        if (error.code !== 'storage/object-not-found') {
            console.error("Storage Delete error:", error);
            toast({ variant: 'destructive', title: 'Storage Delete Failed', description: error.message });
            return;
        }
    }
    
    try {
        const docRef = doc(firestore, COLLECTION_PATH, file.id);
        await deleteDoc(docRef);
        toast({ title: 'File Deleted', description: 'The file has been permanently deleted.' });
    } catch (error: any) {
         console.error("Firestore Delete error:", error);
         toast({ variant: 'destructive', title: 'Firestore Delete Failed', description: error.message });
    }
  };

  return (
    <div className="space-y-8">
      <Alert variant="destructive">
        <UploadCloud className="h-4 w-4" />
        <AlertTitle>Experiencing Upload/Download Issues?</AlertTitle>
        <AlertDescription>
          If you are unable to upload or download files, please verify your Firebase Storage **CORS configuration**. This is a common root cause for storage failures in web apps. Ensure your domain is allowed for GET, POST, PUT, and DELETE methods.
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
            <Input ref={fileInputRef} id="file-input" type="file" onChange={handleFileChange} className="max-w-xs" disabled={!canManage || isUploading} />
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
                <TableHead>Size</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingFiles ? (
                <TableRow><TableCell colSpan={4} className="h-24 text-center">Loading files...</TableCell></TableRow>
              ) : filesError ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center text-destructive">
                    <div className="flex flex-col items-center gap-2">
                        <AlertCircle />
                        <span>Error loading files: {filesError.message}</span>
                    </div>
                  </TableCell>
                </TableRow>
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
                      <Button variant="ghost" size="icon" asChild>
                        <a href={file.downloadURL} target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4" /></a>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(file)} disabled={!canManage}>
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

    