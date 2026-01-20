
'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, FileText, Download, Trash2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

type MockFile = {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadDate: Date;
};

const initialFiles: MockFile[] = [
  { id: '1', name: 'Service_Agreement_Draft.pdf', type: 'application/pdf', size: 120450, uploadDate: new Date('2023-11-10') },
  { id: '2', name: 'Project_Requirements_v2.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 250600, uploadDate: new Date('2023-11-05') },
  { id: '3', name: 'Network_Diagram.png', type: 'image/png', size: 850320, uploadDate: new Date('2023-10-28') },
];


export default function DocumentsPage() {
  const [files, setFiles] = useState<MockFile[]>(initialFiles);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
        const newFile: MockFile = {
          id: (files.length + 1).toString(),
          name: selectedFile.name,
          type: selectedFile.type,
          size: selectedFile.size,
          uploadDate: new Date(),
        };
        setFiles(prevFiles => [newFile, ...prevFiles]);
        setIsUploading(false);
        toast({
          title: 'Upload Successful',
          description: `"${selectedFile.name}" has been uploaded.`,
        });
      }, 1500);
    }
  };

  const handleDelete = (fileId: string) => {
    const fileName = files.find(f => f.id === fileId)?.name;
    setFiles(files.filter(f => f.id !== fileId));
    toast({
      variant: 'destructive',
      title: 'File Deleted',
      description: `"${fileName}" has been deleted.`,
    });
  };
  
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
                    className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50"
                    onClick={handleUploadClick}
                >
                    <Upload className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">Click or drag file to this area to upload</p>
                    <p className="text-xs text-muted-foreground/70">Maximum file size: 10MB</p>
                    <Input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden" 
                        onChange={handleFileChange} 
                        disabled={isUploading}
                    />
                    {isUploading && (
                        <div className="mt-4 flex items-center gap-2 text-primary">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Uploading...</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>My Documents</CardTitle>
                <CardDescription>
                    You have {files.length} documents.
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
                        {files.map((file) => (
                            <TableRow key={file.id}>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-muted-foreground" />
                                    {file.name}
                                </TableCell>
                                <TableCell>{formatBytes(file.size)}</TableCell>
                                <TableCell>{format(file.uploadDate, 'PP')}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" className="mr-2">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={() => handleDelete(file.id)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
