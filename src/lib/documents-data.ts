
export type Document = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  fileUrl: string;
  uploadedAt: string;
  uploaderId: string;
};

export const documentsData: Document[] = [
  {
    id: 'doc-1',
    fileName: 'Project_Proposal_Q3.pdf',
    fileType: 'application/pdf',
    fileSize: '2.5 MB',
    fileUrl: '/placeholder.pdf',
    uploadedAt: '2023-10-15',
    uploaderId: 'user-current',
  },
  {
    id: 'doc-2',
    fileName: 'Technical_Requirements.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: '1.2 MB',
    fileUrl: '/placeholder.docx',
    uploadedAt: '2023-10-12',
    uploaderId: 'user-current',
  },
  {
    id: 'doc-3',
    fileName: 'UI_Mockups_Final.png',
    fileType: 'image/png',
    fileSize: '5.8 MB',
    fileUrl: 'https://picsum.photos/seed/uimockup/800/600',
    uploadedAt: '2023-10-11',
    uploaderId: 'user-current',
  },
  {
    id: 'doc-4',
    fileName: 'Service_Level_Agreement.pdf',
    fileType: 'application/pdf',
    fileSize: '800 KB',
    fileUrl: '/placeholder.pdf',
    uploadedAt: '2023-10-09',
    uploaderId: 'user-current',
  },
  {
    id: 'doc-5',
    fileName: 'Service Category Logos.zip',
    fileType: 'application/zip',
    fileSize: '15.3 MB',
    fileUrl: '/placeholder.zip',
    uploadedAt: '2023-11-12',
    uploaderId: 'user-current',
  },
];
