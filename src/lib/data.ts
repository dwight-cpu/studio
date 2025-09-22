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
    id: 'service-2',
    seller: users[1],
    title: 'Cybersecurity Audit',
    description: 'In-depth security audit of your web applications and network to identify vulnerabilities. We provide a detailed report with actionable recommendations.',
    category: 'Cybersecurity',
    price: 2500,
    rating: 4.8,
    reviews: 88,
    imageUrl: 'https://picsum.photos/seed/2/600/400',
    imageHint: 'cyber security'
  },
  {
    id: 'service-3',
    seller: users[0],
    title: 'Custom Software Development',
    description: 'End-to-end custom software development services. We build robust, scalable, and high-performance software solutions tailored to your specific business needs.',
    category: 'Software Development',
    price: 8000,
    rating: 5.0,
    reviews: 210,
    imageUrl: 'https://picsum.photos/seed/3/600/400',
    imageHint: 'software code'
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
  {
    id: 'service-7',
    seller: users[0],
    title: 'Broadband Internet',
    description: 'High-speed broadband internet for your business needs. Reliable and fast connection.',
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
    description: 'A dedicated, high-performance internet connection for your business. Guaranteed bandwidth and uptime.',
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
    description: 'Software-Defined Wide Area Network implementation to optimize your network performance and reduce costs.',
    category: 'Connectivity',
    price: 3000,
    rating: 4.8,
    reviews: 45,
    imageUrl: 'https://picsum.photos/seed/9/600/400',
    imageHint: 'network diagram'
  },
];

export const transactions: Transaction[] = [
  { id: 'tran-1', service: services[0], buyer: users[2], status: 'Completed', date: '2023-10-15', amount: 1500 },
  { id: 'tran-2', service: services[2], buyer: users[4], status: 'In Progress', date: '2023-11-01', amount: 8000 },
  { id: 'tran-3', service: services[3], buyer: currentUser, status: 'In Progress', date: '2023-11-05', amount: 3200 },
  { id: 'tran-4', service: services[1], buyer: users[2], status: 'Completed', date: '2023-09-20', amount: 2500 },
  { id: 'tran-5', service: services[4], buyer: currentUser, status: 'Completed', date: '2023-10-28', amount: 500 },
  { id: 'tran-6', service: services[5], buyer: users[4], status: 'Initiated', date: '2023-11-10', amount: 12000 },
  { id: 'tran-7', service: services[0], buyer: currentUser, status: 'Cancelled', date: '2023-08-12', amount: 1500 },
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
