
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
import { FileText, UploadCloud, Trash2, Download, HardDriveUpload, FolderUp, DownloadCloud } from 'lucide-react';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const MAX_FILE_SIZE_MB = 20;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface StorageFile {
  name: string;
  url: string;
  fullPath: string;
}

export default function PublicFilesPage() {
  const { user } = useUser();
  const storage = useStorage();
  const { toast } = useToast();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<StorageFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(true);

  useEffect(() => {
    const fetchFiles = async () => {
      if (!storage) return;
      setIsLoadingFiles(true);
      const filesRef = ref(storage, 'public_files');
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
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to load files.' });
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
    setIsUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, `public_files/${selectedFile.name}`);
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
      }
    );
  };

  const handleDelete = async (filePath: string) => {
    if (!storage || !user) {
        if (!user) {
            toast({ variant: 'destructive', title: 'Authentication Required', description: 'You must be logged in to delete files.' });
        }
        return
    };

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

  return (
    <div className="space-y-8">
      <Alert>
        <DownloadCloud className="h-4 w-4" />
        <AlertTitle>Download Test</AlertTitle>
        <AlertDescription>
          To help diagnose the file upload issue, please try downloading this test file. 
          <a href="/test-download.txt" download className="font-semibold underline ml-2">
            Download Test File
          </a>
        </AlertDescription>
      </Alert>
      <div className="flex items-center gap-4">
        <FolderUp className="h-8 w-8 text-primary" />
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Public File Management</h1>
            <p className="text-muted-foreground mt-1">Upload, view, and delete shared public files.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Upload New Public File</CardTitle>
          <CardDescription>Select a file to upload. Max file size: {MAX_FILE_SIZE_MB}MB. Only admins can upload files here.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input type="file" onChange={handleFileChange} className="max-w-xs" />
            <Button onClick={handleUpload} disabled={!selectedFile || isUploading || !user}>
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
          <CardTitle>Uploaded Public Files</CardTitle>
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
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(file.fullPath)} disabled={!user}>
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
                        <h3 className="text-xl font-semibold">No Public Files Yet</h3>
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
