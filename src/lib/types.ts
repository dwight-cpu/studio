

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
  skills?: string[];
  portfolio?: { title: string; description: string; imageUrl: string; imageHint: string; }[];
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

export type HomepageFeaturedCategory = {
  id: string; // e.g., 'sd-wan'
  name: string; // e.g., 'SD-WAN'
  icon: string; // e.g., 'Globe'
  order: number;
};

export type HomepageContent = {
  id: string;
  imageUrl: string;
  imageHint: string;
  updatedAt?: any;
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
  | 'Desk Phones';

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
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
};

export type Conversation = {
    id: string;
    participant: User;
    messages: Message[];
};

// Type for the new local assistant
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

// Schemas for Service Recommendation Flow
export const ServiceRecommendationInputSchema = z.object({
  serviceCategory: z.string().describe('The category of service the user is looking for.'),
  userConfiguration: z.object({}).passthrough().describe('A JSON object representing the user\'s answers from the configuration wizard.'),
});
export type ServiceRecommendationInput = z.infer<typeof ServiceRecommendationInputSchema>;

export const ServiceRecommendationOutputSchema = z.object({
  recommendedServiceId: z.string().describe('The unique ID of the single best service provider that matches the user\'s needs.'),
  justification: z.string().describe('A concise, user-friendly explanation of why this specific service was recommended, highlighting how it meets the user\'s criteria.'),
});
export type ServiceRecommendationOutput = z.infer<typeof ServiceRecommendationOutputSchema>;
