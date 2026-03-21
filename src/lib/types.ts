import { z } from 'genkit';

export type User = {
  id: string;
  name: string;
  avatarPath: string;
  isSeller: boolean;
  url: string;
};

export type UserProfile = {
  id: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  email: string;
  role?: 'Admin' | 'Seller' | 'Buyer' | 'Support';
  title?: string;
  companyName?: string;
  phoneNumber?: string;
  address?: string;
  addressStreet?: string;
  addressCity?: string;
  addressState?: string;
  addressZip?: string;
  skills?: string[];
  portfolio?: { title: string; description: string; imageUrl: string; imageHint: string; }[];
}

export type CompanyIdentity = {
  id: string; // slugified name
  name: string;
  customLogoUrl?: string;
  updatedAt?: any;
};

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  icon: string;
  order: number;
  section: 'Marketplace' | 'Dashboard' | 'Corporate' | 'Resources' | 'Admin';
  isActive: boolean;
}

export type Document = {
  id: string; // from doc.id
  uploadId: string;
  ownerUid: string;
  storagePath: string;
  downloadURL: string;
  originalName: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  createdAt: any; // Firestore Timestamp
};

export type JobOpening = {
  id: string;
  title: string;
  description?: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  createdAt?: any;
};

export type PressRelease = {
  id: string;
  title: string;
  date: string;
  category: 'Corporate' | 'Partnership' | 'Award';
  excerpt: string;
  imageUrl: string;
  createdAt?: any;
};

export type InvestorReport = {
  id: string;
  title: string;
  date: string;
  type: 'Earnings' | 'Annual Report' | 'Fact Sheet' | 'Presentation';
  downloadUrl: string;
  size?: string;
};

export type Review = {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  date: string;
};

export type Testimonial = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  imageHint: string;
  testimonial: string;
  createdAt?: any;
};

export type LeadershipMember = {
  id: string;
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  imageHint: string;
  order: number;
};

export type HomepageFeaturedCategory = {
  id: string; // e.g., 'sd-wan'
  name: string; // e.g., 'SD-WAN'
  icon: string; // e.g., 'Globe'
  order: number;
  color?: string;
};

export type HomepageContent = {
  id: string;
  imageUrl: string;
  imageHint: string;
  updatedAt?: any;
  headline?: string;
  subheadline?: string;
  description?: string;
  copyright?: string;
  tagline?: string;
  logoType?: 'letter' | 'image';
  logoLetter?: string;
  socialLinks?: { icon: string; href: string; label: string; }[];
};

export type Advertisement = {
  id: string;
  advertiserId: string;
  companyName: string;
  adCopy: string;
  imageUrl: string;
  imageHint: string;
  targetUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any; // Firestore Timestamp
};

export type JobApplication = {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantUid: string;
  name: string;
  email: string;
  resumeSource: 'file' | 'link';
  resumeUrl?: string;
  resumeStoragePath?: string;
  coverLetter?: string;
  status: 'pending' | 'reviewed' | 'rejected' | 'accepted';
  createdAt: any;
};

export type ServiceCategory = 
  | 'SD-WAN'
  | 'Data Center Services'
  | 'Cloud Hosting Services (IaaS & PaaS)'
  | 'Internet Access'
  | 'Broadband & Fixed Wireless Access'
  | 'VoIP Solutions'
  | 'Contact Center'
  | 'Cloud Security Services (SSE)'
  | 'Managed Detection and Response (MDR)'
  | 'Extended Detection and Response (XDR)'
  | 'Security Professional Services'
  | 'Cloud Solutions'
  | 'Data Analytics'
  | 'IT Support'
  | 'Mobile Development'
  | 'Mobile Device'
  | 'CPE'
  | 'Mobile Device Management'
  | 'Mobile Services'
  | 'Neo Cloud Providers'
  | 'IT Outsourcing'
  | 'Server Hardware'
  | 'Firewall'
  | 'CRM'
  | 'ERP'
  | 'Accounting Firms'
  | 'Telecom Expense Management'
  | 'Audio Visual'
  | 'Managed PBX'
  | 'POTS Solutions'
  | 'Contact Center AI'
  | 'Chip Manufacturer'
  | 'Managed Security Services'
  | 'Internet Aggregators'
  | 'Payroll and HR Services'
  | 'Business Process Outsourcers'
  | 'DevOps & DevSecOps'
  | 'Internet of Things (IoT) Solutions'
  | 'AI & Machine Learning Services'
  | 'Physical Security Integration'
  | 'Desk Phones'
  | 'Structured Cabling'
  | 'Data Certifications & Attestations'
  | 'Compliance & Certification Services'
  | 'Computers'
  | 'Accounts Payable'
  | 'Cloud Storage'
  | 'UCaaS';

export type Service = {
  id: string;
  seller: User;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
  rating: number;
  reviews: number;
  logoPath: string;
  logoUrl?: string;
  logoHint: string;
  keywords: string[];
  features: string[];
  benefits: string;
  imageUrl: string;
  imageHint: string;
  priceModel: string;
  demoUrl?: string;
  trialUrl?: string;
};

export type Transaction = {
  id: string;
  service: Service;
  buyer: User;
  status: 'Initiated' | 'In Progress' | 'Completed' | 'Cancelled';
  date: string;
  amount: number;
  ledgerHash?: string;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: any;
  isRead?: boolean;
  fileAttachment?: {
    id: string;
    name: string;
    url: string;
    type: string;
  };
};

export type Conversation = {
    id: string;
    participants: string[];
    participantNames: Record<string, string>;
    lastMessage: string;
    updatedAt: any;
    context?: {
      category?: string;
      serviceId?: string;
      serviceTitle?: string;
      providerLogo?: string;
    }
};

export interface AssistantMessage {
  id: string;
  role: 'user' | 'model';
  content: Array<{
    text?: string;
    toolRequest?: {
      name: string;
      input: any;
    };
    toolResponse?: {
      name: string;
      output: any;
    };
  }>;
  audio?: string;
}

export type RecommendedService = Service & {
  justification: string;
  matchScore: number;
};

export const ServiceRecommendationInputSchema = z.object({
  serviceCategory: z.string().describe('The category of service the user is looking for.'),
  userConfiguration: z.object({}).passthrough().describe('A JSON object representing the user\'s answers from the configuration wizard.'),
});
export type ServiceRecommendationInput = z.infer<typeof ServiceRecommendationInputSchema>;

export type ServiceRecommendationOutput = {
  recommendations: RecommendedService[];
};

export const SmartReplyInputSchema = z.object({
  lastMessage: z.string().describe('The last message in the conversation.'),
  category: z.string().optional().describe('The technology domain context.'),
  role: z.string().optional().describe('The role of the current user (e.g., Admin, Buyer).'),
});
export type SmartReplyInput = z.infer<typeof SmartReplyInputSchema>;

export type SmartReplyOutput = {
  suggestions: string[];
};
