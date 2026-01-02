import type { User, Service, Transaction, Conversation } from './types';

export const currentUser: User = {
  id: 'user-current',
  name: 'Volicron',
  avatarUrl: '/logo.png',
  isSeller: true,
};

export const users: User[] = [
  { id: 'user-1', name: 'Cisco', avatarUrl: 'https://picsum.photos/seed/cisco/100/100', isSeller: true },
  { id: 'user-2', name: 'Equinix', avatarUrl: 'https://picsum.photos/seed/equinix/100/100', isSeller: true },
  { id: 'user-3', name: 'AWS', avatarUrl: 'https://picsum.photos/seed/aws/100/100', isSeller: false },
  { id: 'user-4', name: 'AT&T', avatarUrl: 'https://picsum.photos/seed/att/100/100', isSeller: true },
  { id: 'user-5', name: 'Comcast', avatarUrl: 'https://picsum.photos/seed/comcast/100/100', isSeller: false },
  { id: 'user-6', name: 'RingCentral', avatarUrl: 'https://picsum.photos/seed/ringcentral/100/100', isSeller: true },
  { id: 'user-7', name: 'NICE', avatarUrl: 'https://picsum.photos/seed/nice/100/100', isSeller: true },
  { id: 'user-8', name: 'Zscaler', avatarUrl: 'https://picsum.photos/seed/zscaler/100/100', isSeller: true },
  { id: 'user-9', name: 'CrowdStrike', avatarUrl: 'https://picsum.photos/seed/crowdstrike/100/100', isSeller: true },
  { id: 'user-10', name: 'Palo Alto Networks', avatarUrl: 'https://picsum.photos/seed/paloalto-xdr/100/100', isSeller: true },
  { id: 'user-11', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/seed/103/100/100', isSeller: false },
  { id: 'user-12', name: 'Mike Chan', avatarUrl: 'https://picsum.photos/seed/105/100/100', isSeller: false },
  { id: 'user-13', name: 'John Smith', avatarUrl: 'https://picsum.photos/seed/102/100/100', isSeller: true },


];

export const services: Service[] = [
  {
    id: 'sdwan-cisco',
    seller: users[0],
    title: 'Cisco SD-WAN',
    description: 'Cisco SD-WAN is a cloud-delivered overlay WAN architecture that simplifies management, improves security, and optimizes application performance.',
    category: 'SD-WAN',
    price: 150,
    rating: 4.8,
    reviews: 180,
    imageUrl: 'https://picsum.photos/seed/cisco/600/400',
    imageHint: 'network router'
  },
  {
    id: 'dc-equinix',
    seller: users[1],
    title: 'Equinix Data Center Services',
    description: 'World-class data center facilities offering secure, reliable, and interconnected environments for your IT infrastructure.',
    category: 'Data Center Services',
    price: 5000,
    rating: 4.9,
    reviews: 250,
    imageUrl: 'https://picsum.photos/seed/equinix/600/400',
    imageHint: 'server racks'
  },
  {
    id: 'cloud-aws',
    seller: users[2],
    title: 'Amazon Web Services (AWS)',
    description: 'A comprehensive and broadly adopted cloud platform, offering over 200 fully featured services from data centers globally.',
    category: 'Cloud Hosting Services (IaaS & PaaS)',
    price: 1000,
    rating: 4.9,
    reviews: 500,
    imageUrl: 'https://picsum.photos/seed/aws/600/400',
    imageHint: 'cloud infrastructure'
  },
  {
    id: 'dia-att',
    seller: users[3],
    title: 'AT&T Dedicated Internet',
    description: 'Symmetrical, dedicated internet connection with guaranteed bandwidth to support your mission-critical applications.',
    category: 'Dedicated Internet Access',
    price: 600,
    rating: 4.7,
    reviews: 300,
    imageUrl: 'https://picsum.photos/seed/att/600/400',
    imageHint: 'internet connection'
  },
  {
    id: 'bband-comcast',
    seller: users[4],
    title: 'Comcast Business Broadband',
    description: 'Reliable, high-speed broadband internet designed to keep your business running smoothly.',
    category: 'Broadband & Fixed Wireless Access',
    price: 100,
    rating: 4.5,
    reviews: 450,
    imageUrl: 'https://picsum.photos/seed/comcast/600/400',
    imageHint: 'broadband modem'
  },
  {
    id: 'voip-ringcentral',
    seller: users[5],
    title: 'RingCentral VoIP Solutions',
    description: 'An all-in-one cloud phone, video conferencing, and team messaging solution for businesses of all sizes.',
    category: 'VoIP Solutions',
    price: 25,
    rating: 4.8,
    reviews: 400,
    imageUrl: 'https://picsum.photos/seed/ringcentral/600/400',
    imageHint: 'office phone'
  },
  {
    id: 'cc-nice',
    seller: users[6],
    title: 'NICE Contact Center Solutions',
    description: 'The world’s #1 cloud customer experience platform, NICE CXone, helps organizations be first in their industry by delivering exceptional experiences.',
    category: 'Contact Center',
    price: 100,
    rating: 4.9,
    reviews: 320,
    imageUrl: 'https://picsum.photos/seed/nice/600/400',
    imageHint: 'customer service'
  },
  {
    id: 'cloudsec-zscaler',
    seller: users[7],
    title: 'Zscaler Cloud Security (SSE)',
    description: 'A comprehensive Security Service Edge (SSE) platform that provides secure access to the internet and private applications.',
    category: 'Cloud Security Services (SSE)',
    price: 50,
    rating: 4.8,
    reviews: 280,
    imageUrl: 'https://picsum.photos/seed/zscaler/600/400',
    imageHint: 'cloud protection'
  },
  {
    id: 'mdr-crowdstrike',
    seller: users[8],
    title: 'CrowdStrike Managed Detection and Response (MDR)',
    description: '24/7/365 threat hunting and monitoring from a dedicated team of security experts, backed by the CrowdStrike Falcon platform.',
    category: 'Managed Detection and Response (MDR)',
    price: 25,
    rating: 4.9,
    reviews: 350,
    imageUrl: 'https://picsum.photos/seed/crowdstrike/600/400',
    imageHint: 'threat detection'
  },
  {
    id: 'xdr-paloalto',
    seller: users[9],
    title: 'Palo Alto Networks Cortex XDR',
    description: 'The industry’s most comprehensive extended detection and response platform, stopping attacks with data-driven detection.',
    category: 'Extended Detection and Response (XDR)',
    price: 40,
    rating: 4.9,
    reviews: 310,
    imageUrl: 'https://picsum.photos/seed/paloalto-xdr/600/400',
    imageHint: 'cyber defense'
  },
];

export const transactions: Transaction[] = [
  { id: 'tran-1', service: services[8], buyer: users[10], status: 'Completed', date: '2023-10-15', amount: 1500 },
  { id: 'tran-2', service: services[5], buyer: users[11], status: 'In Progress', date: '2023-11-01', amount: 12000 },
  { id: 'tran-3', service: services[9], buyer: currentUser, status: 'In Progress', date: '2023-11-05', amount: 3200 },
  { id: 'tran-4', service: services[6], buyer: users[10], status: 'Completed', date: '2023-09-20', amount: 3500 },
  { id: 'tran-5', service: services[7], buyer: currentUser, status: 'Completed', date: '2023-10-28', amount: 500 },
  { id: 'tran-6', service: services[5], buyer: users[11], status: 'Initiated', date: '2023-11-10', amount: 12000 },
  { id: 'tran-7', service: services[8], buyer: currentUser, status: 'Cancelled', date: '2023-08-12', amount: 1500 },
];

export const conversations: Conversation[] = [
    {
        id: 'conv-1',
        participant: users[10],
        messages: [
            { id: 'msg-1-1', senderId: 'user-11', text: 'Hi, I have a question about the cloud setup.', timestamp: '2023-11-10T10:00:00Z' },
            { id: 'msg-1-2', senderId: 'user-current', text: 'Hello Alex, I\'d be happy to answer. What would you like to know?', timestamp: '2023-11-10T10:01:00Z' },
            { id: 'msg-1-3', senderId: 'user-11', text: 'Is it possible to use a hybrid-cloud approach with my existing on-premise servers?', timestamp: '2023-11-10T10:05:00Z' },
        ]
    },
    {
        id: 'conv-2',
        participant: users[11],
        messages: [
            { id: 'msg-2-1', senderId: 'user-12', text: 'Can we start the software project next week?', timestamp: '2023-11-08T14:30:00Z' },
            { id: 'msg-2-2', senderId: 'user-current', text: 'Yes, we are ready to kick things off. I will send you the project plan shortly.', timestamp: '2023-11-08T14:32:00Z' },
        ]
    },
     {
        id: 'conv-3',
        participant: users[12],
        messages: [
            { id: 'msg-3-1', senderId: 'user-current', text: 'Regarding the IT support contract, can we get a dedicated support agent?', timestamp: '2023-11-11T09:00:00Z' },
            { id: 'msg-3-2', senderId: 'user-13', text: 'Yes, that can be arranged. It would be an additional $100 per month.', timestamp: '2023-11-11T09:05:00Z' },
            { id: 'msg-3-3', senderId: 'user-current', text: 'That sounds reasonable. Let\'s add it to the contract.', timestamp: '2023-11-11T09:06:00Z' },
        ]
    }
]
