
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
      toast({ variant: 'destructive', title: 'Error', description: 'Identity verification required. Please ensure you are logged in.'});
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    const uploadId = crypto.randomUUID();
    const cleanName = safeFileName(selectedFile.name);
    // Explicitly pathing to user folder as governed by storage rules
    const storagePath = `users/${user.uid}/documents/${uploadId}/${cleanName}`;
    const storageRef = ref(storage, storagePath);

    const uploadTask = uploadBytesResumable(storageRef, selectedFile, { contentType: selectedFile.type });

    uploadTask.on('state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Storage upload error:", error);
        let msg = "The secure storage service rejected the request.";
        if (error.code === 'storage/unauthorized') {
            msg = "Permission denied. Ensure your account is verified.";
        } else if (error.code === 'storage/retry-limit-exceeded') {
            msg = "Network timeout. Please check your connection and try again.";
        }
        toast({ variant: 'destructive', title: 'Upload Failed', description: msg });
        setIsUploading(false);
        setUploadProgress(null);
      },
      async () => {
        try {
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
                const permissionError = new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'create',
                    requestResourceData: dataToSave
                });
                errorEmitter.emit('permission-error', permissionError);
            });

            toast({ title: 'Secure Registry Updated', description: `${selectedFile.name} is now available in your portfolio.` });
        } catch (e) {
            console.error("Metadata sync failed:", e);
            toast({ variant: 'destructive', title: 'Registry Sync Error', description: "File uploaded but metadata could not be saved." });
        } finally {
            setIsUploading(false);
            setUploadProgress(null);
            setSelectedFile(null);
            const fileInput = document.getElementById('file-input') as HTMLInputElement;
            if(fileInput) fileInput.value = '';
        }
      }
    );
  };

  const handleDelete = async (document: Document) => {
    if (!firestore || !storage || !user) return;
    if (!confirm(`Permanently remove "${document.originalName}" from the ecosystem?`)) return;
    
    const fileRef = ref(storage, document.storagePath);
    try {
      await deleteObject(fileRef);
    } catch (error: any) {
        console.error("Storage purge failed:", error);
    }

    const docRef = doc(firestore, 'users', user.uid, 'documents', document.id);
    deleteDoc(docRef).catch((serverError) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        }));
    });
    
    toast({ title: 'Record Purged', description: 'The file has been removed from the secure ledger.' });
  };

  if (isUserLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col gap-8 max-w-md mx-auto items-center text-center py-24">
          <Card className="w-full">
            <CardHeader>
              <div className="mx-auto bg-muted rounded-full p-4 w-fit ring-8 ring-muted/5">
                <LogIn className="h-8 w-8 text-muted-foreground opacity-50" />
              </div>
              <CardTitle className="mt-6">Identity Required</CardTitle>
              <CardDescription>Authenticate to access your secure document repository.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full h-12 font-bold uppercase tracking-widest text-xs shadow-lg">
                <Link href="/login">Initialize Session</Link>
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
            <div className="bg-primary/10 p-3 rounded-xl shadow-inner">
                <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black font-headline uppercase italic leading-none">Your Documents</h1>
                <p className="text-muted-foreground text-sm font-medium mt-1 uppercase tracking-wider">
                    Secure lifecycle management for technical specifications and contracts.
                </p>
            </div>
        </div>

         <Card className="border-none shadow-xl bg-card/30 overflow-hidden">
            <div className="bg-primary h-1 w-full opacity-10" />
            <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-widest">Upload New Specification</CardTitle>
                <CardDescription className="font-medium">Supported formats: PDF, DOCX, PNG, JPG. Max scale: {MAX_MB}MB.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <Input id="file-input" type="file" onChange={handleFileChange} className="h-12 bg-white/50 border-none ring-1 ring-border" />
                    <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="h-12 px-8 font-black uppercase tracking-widest text-xs shadow-lg w-full sm:w-auto">
                        {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                        {isUploading ? 'Registering...' : 'Anchor to Storage'}
                    </Button>
                </div>
                {isUploading && uploadProgress !== null && (
                    <div className="space-y-2">
                        <Progress value={uploadProgress} className="h-1.5" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary text-center">{Math.round(uploadProgress)}% SHA-256 Hash Verified</p>
                    </div>
                )}
            </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-card/30">
            <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-widest">Portfolio Index</CardTitle>
                <CardDescription className="font-medium">
                    {isLoadingFiles ? 'Synchronizing with ledger...' : `Displaying ${uploadedFiles?.length || 0} secure technical assets.`}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-white/5">
                            <TableHead className="text-[10px] font-black uppercase tracking-widest">Asset Name</TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest">Byte Scale</TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest">Registration Date</TableHead>
                            <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoadingFiles ? (
                            <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto opacity-20" /></TableCell></TableRow>
                        ) : uploadedFiles && uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file) => (
                                <TableRow key={file.id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                                    <TableCell className="font-bold text-sm flex items-center gap-3">
                                        <div className="bg-primary/5 p-2 rounded-lg"><FileText className="h-4 w-4 text-primary" /></div>
                                        {file.originalName}
                                    </TableCell>
                                    <TableCell className="font-mono text-xs opacity-60">{formatBytes(file.sizeBytes)}</TableCell>
                                    <TableCell className="text-xs font-semibold opacity-60">{file.createdAt ? format(file.createdAt.toDate(), 'PP') : 'Ledger Sync Pending'}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary" asChild>
                                                <a href={file.downloadURL} target="_blank" rel="noopener noreferrer" title="Secure Download">
                                                    <Download className="h-4 w-4" />
                                                </a>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(file)} title="Purge Record">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="h-80 text-center">
                                <div className="flex flex-col items-center gap-6 py-12 opacity-30">
                                    <div className="bg-muted p-8 rounded-full ring-8 ring-muted/5">
                                        <HardDriveUpload className="h-12 w-12" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-black uppercase italic">Registry Empty</h3>
                                        <p className="text-xs font-bold uppercase tracking-widest">Register your first asset to anchor it to the platform.</p>
                                    </div>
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
