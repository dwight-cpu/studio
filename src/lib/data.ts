import type { User, Service, Transaction, Conversation } from './types';

export const currentUser: User = {
  id: 'user-current',
  name: 'Emily White',
  avatarUrl: 'https://picsum.photos/seed/100/100/100',
  isSeller: true,
};

export const users: User[] = [
  { id: 'user-1', name: 'Jane Doe', avatarUrl: 'https://picsum.photos/seed/101/100/100', isSeller: true },
  { id: 'user-2', name: 'John Smith', avatarUrl: 'https://picsum.photos/seed/102/100/100', isSeller: true },
  { id: 'user-3', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/seed/103/100/100', isSeller: false },
  { id: 'user-4', name: 'Sarah Bell', avatarUrl: 'https://picsum.photos/seed/104/100/100', isSeller: true },
  { id: 'user-5', name: 'Mike Chan', avatarUrl: 'https://picsum.photos/seed/105/100/100', isSeller: false },
  currentUser,
];

export const services: Service[] = [
  {
    id: 'service-7',
    seller: users[0],
    title: 'Broadband Internet',
    description: 'High-speed broadband internet for your business needs. Reliable and fast connection. Includes access loops.',
    category: 'Connectivity',
    price: 100,
    rating: 4.5,
    reviews: 200,
    imageUrl: 'https://picsum.photos/seed/7/600/400',
    imageHint: 'internet cable'
  },
  {
    id: 'service-8',
    seller: users[1],
    title: 'Dedicated Internet Access',
    description: 'A dedicated, high-performance internet connection for your business. Guaranteed bandwidth and uptime. Includes access loops.',
    category: 'Connectivity',
    price: 500,
    rating: 4.9,
    reviews: 50,
    imageUrl: 'https://picsum.photos/seed/8/600/400',
    imageHint: 'server room'
  },
  {
    id: 'service-9',
    seller: users[3],
    title: 'SD-WAN Implementation',
    description: 'Software-Defined Wide Area Network implementation to optimize your network performance and reduce costs. Includes access loops.',
    category: 'Connectivity',
    price: 3000,
    rating: 4.8,
    reviews: 45,
    imageUrl: 'https://picsum.photos/seed/9/600/400',
    imageHint: 'network diagram'
  },
  {
    id: 'service-10',
    seller: users[1],
    title: 'DDoS Mitigation',
    description: 'Protect your network from Distributed Denial of Service attacks with our advanced mitigation solutions.',
    category: 'Security Services',
    price: 1200,
    rating: 4.9,
    reviews: 60,
    imageUrl: 'https://picsum.photos/seed/10/600/400',
    imageHint: 'network security'
  },
  {
    id: 'service-11',
    seller: users[3],
    title: 'Managed Detection and Response (MDR)',
    description: '24/7 monitoring, detection, and response to threats across your environment.',
    category: 'Security Services',
    price: 4000,
    rating: 4.8,
    reviews: 55,
    imageUrl: 'https://picsum.photos/seed/11/600/400',
    imageHint: 'security dashboard'
  },
  {
    id: 'service-12',
    seller: users[0],
    title: 'Security Operations Center (SOC)',
    description: 'A dedicated team of security experts providing 24/7 monitoring and analysis of your security posture.',
    category: 'Security Services',
    price: 6000,
    rating: 4.9,
    reviews: 70,
    imageUrl: 'https://picsum.photos/seed/12/600/400',
    imageHint: 'security operations'
  },
  {
    id: 'service-2',
    seller: users[1],
    title: 'Cybersecurity Assessments',
    description: 'In-depth security assessments to identify vulnerabilities and ensure compliance with standards like CMMC, PCI, HIPAA, GDPR, and NIST (800-171, etc.).',
    category: 'Security Services',
    price: 3500,
    rating: 4.8,
    reviews: 92,
    imageUrl: 'https://picsum.photos/seed/2/600/400',
    imageHint: 'cyber security'
  },
  {
    id: 'service-13',
    seller: users[0],
    title: 'VoIP Solutions',
    description: 'Modern, cloud-based VoIP phone systems for your business, offering flexibility and cost savings.',
    category: 'Unified Communications',
    price: 50,
    rating: 4.7,
    reviews: 150,
    imageUrl: 'https://picsum.photos/seed/13/600/400',
    imageHint: 'office phone'
  },
  {
    id: 'service-14',
    seller: users[3],
    title: 'Contact Center as a Service (CCaaS)',
    description: 'Advanced contact center solutions with AI-powered features, workforce management (WFM), and integrations with MS Teams, Cisco Webex, Zoom, and RingCentral.',
    category: 'Unified Communications',
    price: 5000,
    rating: 4.9,
    reviews: 80,
    imageUrl: 'https://picsum.photos/seed/14/600/400',
    imageHint: 'call center'
  },
  {
    id: 'service-15',
    seller: users[1],
    title: 'POTS Replacement',
    description: 'Transition your old copper phone lines (POTS) to modern IP-based solutions with providers like Mach Technologies, Fortify, Granite, and Ooma.',
    category: 'POTS Replacement',
    price: 200,
    rating: 4.8,
    reviews: 110,
    imageUrl: 'https://picsum.photos/seed/15/600/400',
    imageHint: 'telephone lines'
  },
  {
    id: 'service-1',
    seller: users[0],
    title: 'Cloud Infrastructure Setup',
    description: 'Comprehensive setup of scalable and secure cloud infrastructure on AWS, Azure, or Google Cloud. Includes VPC configuration, server provisioning, and network security.',
    category: 'Cloud Solutions',
    price: 1500,
    rating: 4.9,
    reviews: 124,
    imageUrl: 'https://picsum.photos/seed/1/600/400',
    imageHint: 'cloud server'
  },
  {
    id: 'service-4',
    seller: users[3],
    title: 'Data Analytics & Visualization',
    description: 'Unlock insights from your data. We offer data analysis, dashboard creation (Tableau, PowerBI), and machine learning model implementation.',
    category: 'Data Analytics',
    price: 3200,
    rating: 4.7,
    reviews: 95,
    imageUrl: 'https://picsum.photos/seed/4/600/400',
    imageHint: 'data chart'
  },
  {
    id: 'service-5',
    seller: users[1],
    title: '24/7 IT Support & Helpdesk',
    description: 'Reliable and responsive IT support for your team. We provide round-the-clock helpdesk services to resolve technical issues quickly.',
    category: 'IT Support',
    price: 500,
    rating: 4.9,
    reviews: 340,
    imageUrl: 'https://picsum.photos/seed/5/600/400',
    imageHint: 'tech support'
  },
  {
    id: 'service-6',
    seller: users[3],
    title: 'Native Mobile App Development',
    description: 'We design and develop high-quality native mobile applications for iOS and Android, focusing on user experience and performance.',
    category: 'Mobile Development',
    price: 12000,
    rating: 4.8,
    reviews: 76,
    imageUrl: 'https://picsum.photos/seed/6/600/400',
    imageHint: 'mobile app'
  },
];

export const transactions: Transaction[] = [
  { id: 'tran-1', service: services[10], buyer: users[2], status: 'Completed', date: '2023-10-15', amount: 1500 },
  { id: 'tran-2', service: services[13], buyer: users[4], status: 'In Progress', date: '2023-11-01', amount: 12000 },
  { id: 'tran-3', service: services[11], buyer: currentUser, status: 'In Progress', date: '2023-11-05', amount: 3200 },
  { id: 'tran-4', service: services[6], buyer: users[2], status: 'Completed', date: '2023-09-20', amount: 3500 },
  { id: 'tran-5', service: services[12], buyer: currentUser, status: 'Completed', date: '2023-10-28', amount: 500 },
  { id: 'tran-6', service: services[13], buyer: users[4], status: 'Initiated', date: '2023-11-10', amount: 12000 },
  { id: 'tran-7', service: services[10], buyer: currentUser, status: 'Cancelled', date: '2023-08-12', amount: 1500 },
];

export const conversations: Conversation[] = [
    {
        id: 'conv-1',
        participant: users[2],
        messages: [
            { id: 'msg-1-1', senderId: 'user-3', text: 'Hi, I have a question about the cloud setup.', timestamp: '2023-11-10T10:00:00Z' },
            { id: 'msg-1-2', senderId: 'user-current', text: 'Hello Alex, I\'d be happy to answer. What would you like to know?', timestamp: '2023-11-10T10:01:00Z' },
            { id: 'msg-1-3', senderId: 'user-3', text: 'Is it possible to use a hybrid-cloud approach with my existing on-premise servers?', timestamp: '2023-11-10T10:05:00Z' },
        ]
    },
    {
        id: 'conv-2',
        participant: users[4],
        messages: [
            { id: 'msg-2-1', senderId: 'user-5', text: 'Can we start the software project next week?', timestamp: '2023-11-08T14:30:00Z' },
            { id: 'msg-2-2', senderId: 'user-current', text: 'Yes, we are ready to kick things off. I will send you the project plan shortly.', timestamp: '2023-11-08T14:32:00Z' },
        ]
    },
     {
        id: 'conv-3',
        participant: users[1],
        messages: [
            { id: 'msg-3-1', senderId: 'user-current', text: 'Regarding the IT support contract, can we get a dedicated support agent?', timestamp: '2023-11-11T09:00:00Z' },
            { id: 'msg-3-2', senderId: 'user-2', text: 'Yes, that can be arranged. It would be an additional $100 per month.', timestamp: '2023-11-11T09:05:00Z' },
            { id: 'msg-3-3', senderId: 'user-current', text: 'That sounds reasonable. Let\'s add it to the contract.', timestamp: '2023-11-11T09:06:00Z' },
        ]
    }
]

    