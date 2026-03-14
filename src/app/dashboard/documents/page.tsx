'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { FileText, Download, Trash2, LogIn, Loader2, UploadCloud, ShieldCheck, CheckCircle2, Globe, AlertCircle, Sparkles, Database } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useStorage, useMemoFirebase } from '@/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject, UploadTaskSnapshot } from 'firebase/storage';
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
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'handshaking' | 'transferring' | 'anchoring'>('idle');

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
      toast({ variant: 'destructive', title: 'Service Error', description: 'System not ready.'});
      return;
    }

    setIsUploading(true);
    setUploadProgress(1); // Start at 1% to show active session
    setUploadStatus('handshaking');

    const uploadId = crypto.randomUUID();
    const cleanName = safeFileName(selectedFile.name);
    const storagePath = `users/${user.uid}/documents/${uploadId}/${cleanName}`;
    const storageRef = ref(storage, storagePath);

    const uploadTask = uploadBytesResumable(storageRef, selectedFile, { 
        contentType: selectedFile.type,
        customMetadata: { owner: user.uid }
    });

    // Handshake Monitor: If no bytes are transferred within 15s, fail explicitly
    const handshakeTimeout = setTimeout(() => {
        if (uploadProgress <= 1) {
            uploadTask.cancel();
            setIsUploading(false);
            setUploadStatus('idle');
            toast({ 
                variant: 'destructive', 
                title: 'Connection Timeout', 
                description: 'The cloud storage handshake failed. This often indicates a network restriction or session mismatch. Please refresh and try again.' 
            });
        }
    }, 15000);

    uploadTask.on('state_changed',
        (snapshot: UploadTaskSnapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(Math.max(1, Math.round(progress)));
            if (progress > 0) {
                clearTimeout(handshakeTimeout);
                setUploadStatus(progress < 100 ? 'transferring' : 'anchoring');
            }
        },
        (err) => {
            clearTimeout(handshakeTimeout);
            console.error("Upload process failed:", err);
            setIsUploading(false);
            setUploadStatus('idle');
            toast({ 
                variant: 'destructive', 
                title: 'Upload Stalled', 
                description: `Code: ${err.code}. The transfer was rejected by the cloud service.` 
            });
        },
        async () => {
            clearTimeout(handshakeTimeout);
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
                toast({ title: 'Record Anchored', description: `${selectedFile.name} successfully registered to the ledger.` });
                setSelectedFile(null);
                setUploadProgress(0);
                setUploadStatus('idle');
                if (fileInputRef.current) fileInputRef.current.value = '';
            } catch (err: any) {
                toast({ variant: 'destructive', title: 'Registry Sync Error', description: err.message });
            } finally {
                setIsUploading(false);
            }
        }
    );
  };

  const handleDelete = async (document: Document) => {
    if (!firestore || !storage || !user) return;
    if (!confirm(`Permanently remove "${document.originalName}" from the ledger?`)) return;
    
    const fileRef = ref(storage, document.storagePath);
    try {
      await deleteObject(fileRef);
    } catch (error: any) {
        console.warn("Physical asset missing, proceeding with ledger cleanup.");
    }

    const docRef = doc(firestore, 'users', user.uid, 'documents', document.id);
    await deleteDoc(docRef);
    toast({ title: 'Record Purged' });
  };

  if (isUserLoading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <div className="flex flex-col gap-8 max-md mx-auto items-center text-center py-24">
          <Card className="w-full">
            <CardHeader>
              <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                <LogIn className="h-8 w-8 text-muted-foreground opacity-50" />
              </div>
              <CardTitle className="mt-6 font-black uppercase italic">Identity Required</CardTitle>
              <CardDescription>Authenticate to access your secure technical portfolio.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full h-12 font-black uppercase tracking-widest text-xs">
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

  const getStatusText = () => {
      switch(uploadStatus) {
          case 'handshaking': return 'Handshaking with Cloud...';
          case 'transferring': return 'Transferring Data...';
          case 'anchoring': return 'Anchoring to Ledger...';
          default: return '';
      }
  };

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-24">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-xl">
                <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black font-headline uppercase italic leading-none">Technical Portfolio</h1>
                <p className="text-muted-foreground text-sm font-medium mt-1">
                    Secure lifecycle management for specifications and contracts.
                </p>
            </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
                { label: "Identity Sync", status: "Active", icon: ShieldCheck, color: "text-green-500", bg: "bg-green-500/5" },
                { label: "Cloud Storage", status: storage ? "Connected" : "Disconnected", icon: Globe, color: storage ? "text-blue-500" : "text-destructive", bg: "bg-blue-500/5" },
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

         <Card className="border-none shadow-xl bg-card/30 overflow-hidden rounded-3xl">
            <CardHeader className="p-8">
                <CardTitle className="text-lg font-black uppercase tracking-widest">Register New Specification</CardTitle>
                <CardDescription className="font-bold text-xs mt-1">Max scale: {MAX_MB}MB. Atomic cloud anchoring active.</CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-6">
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                />
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div 
                        className={cn(
                            "flex-1 h-14 flex items-center px-6 rounded-2xl border-2 border-dashed transition-all",
                            selectedFile ? "border-primary/40 bg-primary/5" : "border-white/10 bg-muted/20 hover:border-white/20 cursor-pointer"
                        )}
                        onClick={() => !isUploading && fileInputRef.current?.click()}
                    >
                        {selectedFile ? (
                            <div className="flex items-center gap-3 w-full">
                                <FileText className="h-5 w-5 text-primary" />
                                <span className="text-xs font-bold uppercase tracking-wider text-primary truncate">
                                    {selectedFile.name}
                                </span>
                            </div>
                        ) : (
                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground truncate">
                                Select technical asset from hard drive...
                            </span>
                        )}
                    </div>
                    <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="h-14 px-10 font-black uppercase tracking-widest text-xs shadow-xl w-full sm:w-auto">
                        {isUploading ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <UploadCloud className="mr-3 h-5 w-5" />}
                        {isUploading ? 'Anchoring...' : 'Register Asset'}
                    </Button>
                </div>
                {isUploading && (
                    <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                            <span className="text-primary flex items-center gap-2">
                                <Sparkles className="h-3 w-3 animate-pulse" />
                                {getStatusText()}
                            </span>
                            <span className="text-muted-foreground">{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} className="h-1.5" />
                    </div>
                )}
            </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-card/30 rounded-3xl overflow-hidden">
            <CardHeader className="p-8">
                <CardTitle className="text-lg font-black uppercase tracking-widest flex items-center gap-2">
                    <Database className="h-5 w-5 text-primary opacity-40" />
                    Portfolio Index
                </CardTitle>
                <CardDescription className="font-bold text-xs mt-1">
                    {isLoadingFiles ? 'Syncing...' : `${uploadedFiles?.length || 0} secure technical assets anchored to your identity.`}
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted/10 h-14">
                        <TableRow className="border-white/5 hover:bg-transparent">
                            <TableHead className="px-8 text-[10px] font-black uppercase tracking-widest">Asset Identity</TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest">Byte Scale</TableHead>
                            <TableHead className="text-right px-8 text-[10px] font-black uppercase tracking-widest">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {!isLoadingFiles && uploadedFiles && uploadedFiles.length > 0 ? (
                            uploadedFiles.map((file) => (
                                <TableRow key={file.id} className="border-white/5 hover:bg-white/[0.02] h-20 transition-colors">
                                    <TableCell className="px-8 font-bold text-sm">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-2 rounded-lg">
                                                <FileText className="h-4 w-4 text-primary" />
                                            </div>
                                            <div>
                                                <p className="uppercase tracking-tight leading-none">{file.originalName}</p>
                                                <p className="text-[9px] font-black text-muted-foreground/60 uppercase mt-1.5">{file.contentType}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-mono text-[10px] font-black text-muted-foreground/80">{formatBytes(file.sizeBytes)}</TableCell>
                                    <TableCell className="text-right px-8">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary" asChild>
                                                <a href={file.downloadURL} target="_blank" rel="noopener noreferrer">
                                                    <Download className="h-5 w-5" />
                                                </a>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(file)}>
                                                <Trash2 className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : isLoadingFiles ? (
                            <TableRow><TableCell colSpan={3} className="h-64 text-center"><Loader2 className="h-12 w-12 animate-spin mx-auto text-primary opacity-20" /></TableCell></TableRow>
                        ) : (
                          <TableRow>
                            <TableCell colSpan={3} className="h-64 text-center opacity-30">
                                <div className="flex flex-col items-center gap-4">
                                    <FileText className="h-12 w-12" />
                                    <p className="text-xs font-black uppercase tracking-[0.2em]">Portfolio Repository Empty</p>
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
