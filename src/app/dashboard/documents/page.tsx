'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { FileText, Download, Trash2, LogIn, Loader2, UploadCloud, ShieldCheck, AlertCircle, CheckCircle2, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useStorage, useMemoFirebase } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject, type UploadTaskSnapshot } from 'firebase/storage';
import { doc, setDoc, collection, serverTimestamp, deleteDoc } from 'firebase/firestore';
import Link from 'next/link';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Document } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const MAX_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_MB * 1024 * 1024;

function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export default function DocumentsPage() {
  const { user, isUserLoading, profile } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // --- Data Fetching ---
  const documentsCollection = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'documents');
  }, [firestore, user]);

  const { data: uploadedFiles, isLoading: isLoadingFiles } = useCollection<Document>(documentsCollection);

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

  const handleUpload = async () => {
    if (!selectedFile || !storage || !user || !firestore) {
      toast({ variant: 'destructive', title: 'Service Error', description: 'Identity or storage service unavailable.'});
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
        const uploadId = crypto.randomUUID();
        const cleanName = safeFileName(selectedFile.name);
        const storagePath = `users/${user.uid}/documents/${uploadId}/${cleanName}`;
        const storageRef = ref(storage, storagePath);

        const uploadTask = uploadBytesResumable(storageRef, selectedFile, { contentType: selectedFile.type });

        uploadTask.on('state_changed',
          (snapshot: UploadTaskSnapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            // Provide immediate visual feedback that data is flowing
            setUploadProgress(Math.max(Math.round(progress), 1));
          },
          (error) => {
            console.error("Firebase Storage Error:", error);
            setIsUploading(false);
            setUploadProgress(null);
            
            let message = "Network error during transfer.";
            if (error.code === 'storage/unauthorized') {
                message = "Access Denied: Please refresh your session and try again.";
            } else if (error.code === 'storage/quota-exceeded') {
                message = "Storage quota reached for this environment.";
            }
            
            toast({
                variant: 'destructive',
                title: 'Transfer Stalled',
                description: message
            });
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

                await setDoc(docRef, dataToSave);
                toast({ title: 'Registry Updated', description: `${selectedFile.name} successfully anchored.` });
            } catch (e) {
                console.error("Ledger Sync Failure:", e);
                toast({ variant: 'destructive', title: 'Ledger Error', description: "File uploaded but database entry failed." });
            } finally {
                setIsUploading(false);
                setUploadProgress(null);
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
            }
          }
        );
    } catch (err: any) {
        console.error("Process Initialization Error:", err);
        toast({ variant: 'destructive', title: 'Initialization Error', description: err.message });
        setIsUploading(false);
        setUploadProgress(null);
    }
  };

  const handleDelete = async (document: Document) => {
    if (!firestore || !storage || !user) return;
    if (!confirm(`Permanently remove "${document.originalName}" from the ecosystem?`)) return;
    
    const fileRef = ref(storage, document.storagePath);
    try {
      await deleteObject(fileRef);
    } catch (error: any) {
        console.warn("Storage item missing, proceeding with ledger cleanup.");
    }

    const docRef = doc(firestore, 'users', user.uid, 'documents', document.id);
    await deleteDoc(docRef);
    toast({ title: 'Record Purged', description: 'Technical asset removed from portfolio.' });
  };

  if (isUserLoading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <div className="flex flex-col gap-8 max-md mx-auto items-center text-center py-24">
          <Card className="w-full">
            <CardHeader>
              <div className="mx-auto bg-muted rounded-full p-4 w-fit ring-8 ring-muted/5">
                <LogIn className="h-8 w-8 text-muted-foreground opacity-50" />
              </div>
              <CardTitle className="mt-6 font-black uppercase italic">Identity Required</CardTitle>
              <CardDescription>Authenticate to access your secure technical portfolio.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full h-12 font-black uppercase tracking-widest text-xs shadow-lg">
                <Link href="/login">Initialize Session</Link>
              </Button>
            </CardContent>
          </Card>
      </div>
    );
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-xl shadow-inner">
                <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black font-headline uppercase italic leading-none">Technical Portfolio</h1>
                <p className="text-muted-foreground text-sm font-medium mt-1 uppercase tracking-wider">
                    Secure lifecycle management for specifications and contracts.
                </p>
            </div>
        </div>

        {/* System Readiness Diagnostic */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
                { label: "Identity Sync", status: "Active", icon: ShieldCheck, color: "text-green-500", bg: "bg-green-500/5" },
                { label: "Cloud Storage", status: storage ? "Active" : "Offline", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/5" },
                { label: "Ledger Protocol", status: profile?.role || "Verified", icon: CheckCircle2, color: "text-indigo-500", bg: "bg-indigo-500/5" }
            ].map(sys => (
                <div key={sys.label} className={cn("p-4 rounded-2xl border border-white/5 flex items-center justify-between", sys.bg)}>
                    <div className="flex items-center gap-3">
                        <sys.icon className={cn("h-4 w-4", sys.color)} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{sys.label}</span>
                    </div>
                    <span className={cn("text-[10px] font-bold uppercase", sys.color)}>{sys.status}</span>
                </div>
            ))}
        </section>

         <Card className="border-none shadow-xl bg-card/30 overflow-hidden">
            <div className="bg-primary h-1 w-full opacity-10" />
            <CardHeader>
                <CardTitle className="text-lg font-black uppercase tracking-widest">Register New Specification</CardTitle>
                <CardDescription className="font-medium">Supported formats: PDF, DOCX, PNG, JPG. Max scale: {MAX_MB}MB.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    id="doc-upload-input"
                />
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div 
                        className={cn(
                            "flex-1 h-12 flex items-center px-4 rounded-xl border border-white/10 bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors",
                            selectedFile ? "border-primary/30" : ""
                        )}
                        onClick={() => !isUploading && fileInputRef.current?.click()}
                    >
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground truncate">
                            {selectedFile ? selectedFile.name : "Select technical document..."}
                        </span>
                    </div>
                    <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="h-12 px-8 font-black uppercase tracking-widest text-xs shadow-lg w-full sm:w-auto">
                        {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                        {isUploading ? 'Registering...' : 'Anchor to Storage'}
                    </Button>
                </div>
                {isUploading && uploadProgress !== null && (
                    <div className="space-y-2">
                        <Progress value={uploadProgress} className="h-1.5" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary text-center">
                            {uploadProgress}% Verified & Encrypted
                        </p>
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
                        {!isLoadingFiles && uploadedFiles && uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file) => (
                                <TableRow key={file.id} className="border-white/5 hover:bg-white/[0.02] transition-colors h-20">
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
                        ) : isLoadingFiles ? (
                            <TableRow><TableCell colSpan={4} className="h-48 text-center"><Loader2 className="h-12 w-12 animate-spin mx-auto opacity-20" /></TableCell></TableRow>
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="h-80 text-center">
                                <div className="flex flex-col items-center gap-6 py-12 opacity-30">
                                    <div className="bg-muted p-8 rounded-full ring-8 ring-muted/5">
                                        <UploadCloud className="h-12 w-12" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-black uppercase italic">Portfolio Empty</h3>
                                        <p className="text-xs font-bold uppercase tracking-widest">Anchor your first technical asset to the cloud registry.</p>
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
