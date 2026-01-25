
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Download, Trash2, LogIn, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { useUser } from '@/firebase';
import Link from 'next/link';
import { documentsData, type Document } from '@/lib/documents-data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  
  const [files, setFiles] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (!isUserLoading) {
      if (user) {
        // In a real app, you'd fetch user-specific documents.
        // Here, we just filter the static data.
        setFiles(documentsData.filter(doc => doc.uploaderId === 'user-current'));
      }
      setIsLoading(false);
    }
  }, [user, isUserLoading]);

  const handleDelete = (fileId: string) => {
    if (!confirm(`Are you sure you want to delete this file? This is a mock action.`)) {
        return;
    }
    
    setFiles(prevFiles => prevFiles.filter(f => f.id !== fileId));
    toast({
      title: 'File Removed',
      description: `The file has been removed from the list. (This is a simulation)`,
    });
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
                <h1 className="text-3xl font-bold tracking-tight">Document Management</h1>
                <p className="text-muted-foreground mt-1">
                    View and manage your project-related documents.
                </p>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>My Documents</CardTitle>
                <CardDescription>
                    You have {files.length} documents. You can manage this list in <code>src/lib/documents-data.ts</code>.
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
                        {files.length > 0 ? (
                            files.map((file) => {
                                const isPlaceholderUrl = file.fileUrl.startsWith('/placeholder');
                                return (
                                <TableRow key={file.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                        {file.fileName}
                                    </TableCell>
                                    <TableCell>{file.fileSize}</TableCell>
                                    <TableCell>{isClient ? format(new Date(file.uploadedAt), 'PP') : null}</TableCell>
                                    <TableCell className="text-right">
                                        {isPlaceholderUrl ? (
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="mr-2" disabled>
                                                            <Download className="h-4 w-4" />
                                                        </Button>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Provide a valid public URL in `documents-data.ts` to enable.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        ) : (
                                            <Button variant="ghost" size="icon" className="mr-2" asChild>
                                                <a href={file.fileUrl} download={file.fileName}>
                                                    <Download className="h-4 w-4" />
                                                </a>
                                            </Button>
                                        )}
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(file.id)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )})
                        ) : (
                          <TableRow>
                            <TableCell colSpan={4} className="h-48 text-center">
                                <div className="flex flex-col items-center gap-4">
                                    <FileText className="h-16 w-16 text-muted-foreground/30" />
                                    <h3 className="text-xl font-semibold">No Documents Found</h3>
                                    <p className="text-muted-foreground">Add documents to <code>src/lib/documents-data.ts</code> to see them here.</p>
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
