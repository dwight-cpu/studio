
import type { User, Service, Transaction, Conversation } from './types';
import { allGeneratedServices } from './providers';

export const currentUser: User = {
  id: 'user-current',
  name: 'Letnix',
  avatarPath: 'https://logo.clearbit.com/volicron.com',
  isSeller: true,
  url: 'https://letnix.com',
};

export const users: User[] = [
  { id: 'user-1', name: 'Cisco', avatarPath: 'https://logo.clearbit.com/cisco.com', isSeller: true, url: 'https://cisco.com' },
  { id: 'user-2', name: 'Equinix', avatarPath: 'https://logo.clearbit.com/equinix.com', isSeller: true, url: 'https://equinix.com' },
  { id: 'user-3', name: 'AWS', avatarPath: 'https://logo.clearbit.com/aws.amazon.com', isSeller: false, url: 'https://aws.amazon.com' },
  { id: 'user-4', name: 'AT&T', avatarPath: 'https://logo.clearbit.com/att.com', isSeller: true, url: 'https://att.com' },
  { id: 'user-5', name: 'Comcast', avatarPath: 'https://logo.clearbit.com/comcast.com', isSeller: false, url: 'https://comcast.com' },
  { id: 'user-6', name: 'RingCentral', avatarPath: 'https://logo.clearbit.com/ringcentral.com', isSeller: true, url: 'https://ringcentral.com' },
  { id: 'user-7', name: 'NICE', avatarPath: 'https://logo.clearbit.com/nice.com', isSeller: true, url: 'https://nice.com' },
  { id: 'user-8', name: 'Zscaler', avatarPath: 'https://logo.clearbit.com/zscaler.com', isSeller: true, url: 'https://zscaler.com' },
  { id: 'user-9', name: 'CrowdStrike', avatarPath: 'https://logo.clearbit.com/crowdstrike.com', isSeller: true, url: 'https://crowdstrike.com' },
  { id: 'user-10', name: 'Palo Alto Networks', avatarPath: 'https://logo.clearbit.com/paloaltonetworks.com', isSeller: true, url: 'https://paloaltonetworks.com' },
  { id: 'user-11', name: 'Alex Ray', avatarPath: `https://avatar.vercel.sh/alex.ray.png`, isSeller: false, url: '#' },
  { id: 'user-12', name: 'Mike Chan', avatarPath: `https://avatar.vercel.sh/mike.chan.png`, isSeller: false, url: '#' },
  { id: 'user-13', name: 'John Smith', avatarPath: `https://avatar.vercel.sh/john.smith.png`, isSeller: true, url: '#' },
  { id: 'user-14', name: 'Sarah Lee', avatarPath: `https://avatar.vercel.sh/sarah.lee.png`, isSeller: false, url: '#' },
  { id: 'user-15', name: 'David Chen', avatarPath: `https://avatar.vercel.sh/david.chen.png`, isSeller: false, url: '#' },
];

export const allServices: Service[] = allGeneratedServices;

const generateTransactions = () => {
    const services = allGeneratedServices || [];
    const userAlex = users.find(u => u.id === 'user-11');
    const userMike = users.find(u => u.id === 'user-12');
    const userSarah = users.find(u => u.id === 'user-14');
    const userDavid = users.find(u => u.id === 'user-15');

    // These IDs must match the slugified logic in providers.ts exactly
    return [
        { id: 'tran-1', service: services.find(s => s.id === 'managed-detection-and-response-mdr-crowdstrike')!, buyer: userAlex!, status: 'Completed', date: '2023-10-15', amount: 1500 },
        { id: 'tran-2', service: services.find(s => s.id === 'voip-solutions-ringcentral')!, buyer: userMike!, status: 'In Progress', date: '2023-11-01', amount: 12000 },
        { id: 'tran-3', service: services.find(s => s.id === 'managed-detection-and-response-mdr-rapid7')!, buyer: currentUser, status: 'In Progress', date: '2023-11-05', amount: 3200 },
        { id: 'tran-4', service: services.find(s => s.id === 'contact-center-nice')!, buyer: userAlex!, status: 'Completed', date: '2023-09-20', amount: 3500 },
        { id: 'tran-5', service: services.find(s => s.id === 'contact-center-genesys')!, buyer: currentUser, status: 'Completed', date: '2023-10-28', amount: 500 },
        { id: 'tran-6', service: services.find(s => s.id === 'voip-solutions-ringcentral')!, buyer: userMike!, status: 'Initiated', date: '2023-11-10', amount: 12000 },
        { id: 'tran-7', service: services.find(s => s.id === 'cloud-security-services-sse-zscaler')!, buyer: currentUser, status: 'Cancelled', date: '2023-08-12', amount: 1500 },
        { id: 'tran-8', service: services.find(s => s.id === 'sd-wan-cisco')!, buyer: userSarah!, status: 'Completed', date: '2023-07-25', amount: 8000 },
        { id: 'tran-9', service: services.find(s => s.id === 'extended-detection-and-response-xdr-palo-alto-networks')!, buyer: userDavid!, status: 'In Progress', date: '2023-11-12', amount: 4000 },
        { id: 'tran-10', service: services.find(s => s.id === 'data-center-services-equinix')!, buyer: userSarah!, status: 'Completed', date: '2023-06-30', amount: 25000 },
    ].filter(t => t.service && t.buyer) as Transaction[];
};

export const allTransactions: Transaction[] = generateTransactions();


export const conversations: Conversation[] = [
    {
        id: 'conv-1',
        participant: users.find(u => u.id === 'user-11')!,
        messages: [
            { id: 'msg-1-1', senderId: 'user-11', text: 'Hi, I have a question about the cloud setup.', timestamp: '2023-11-10T10:00:00Z' },
            { id: 'msg-1-2', senderId: 'user-current', text: 'Hello Alex, I\'d be happy to answer. What would you like to know?', timestamp: '2023-11-10T10:01:00Z' },
            { id: 'msg-1-3', senderId: 'user-11', text: 'Is it possible to use a hybrid-cloud approach with my existing on-premise servers?', timestamp: '2023-11-10T10:05:00Z' },
        ]
    },
    {
        id: 'conv-2',
        participant: users.find(u => u.id === 'user-12')!,
        messages: [
            { id: 'msg-2-1', senderId: 'user-12', text: 'Can we start the software project next week?', timestamp: '2023-11-08T14:30:00Z' },
            { id: 'msg-2-2', senderId: 'user-current', text: 'Yes, we are ready to kick things off. I will send you the project plan shortly.', timestamp: '2023-11-08T14:32:00Z' },
        ]
    },
     {
        id: 'conv-3',
        participant: users.find(u => u.id === 'user-13')!,
        messages: [
            { id: 'msg-3-1', senderId: 'user-current', text: 'Regarding the IT support contract, can we get a dedicated support agent?', timestamp: '2023-11-11T09:00:00Z' },
            { id: 'msg-3-2', senderId: 'user-13', text: 'Yes, that can be arranged. It would be an additional $100 per month.', timestamp: '2023-11-11T09:05:00Z' },
            { id: 'msg-3-3', senderId: 'user-current', text: 'That sounds reasonable. Let\'s add it to the contract.', timestamp: '2023-11-11T09:06:00Z' },
        ]
    },
    {
        id: 'conv-4',
        participant: users.find(u => u.id === 'user-1')!,
        messages: [
            { id: 'msg-4-1', senderId: 'user-current', text: 'I need a quote for 50 Catalyst switches for a new office build-out.', timestamp: '2023-11-12T11:00:00Z' },
            { id: 'msg-4-2', senderId: 'user-1', text: 'Of course. Can you provide the exact model numbers you are looking for?', timestamp: '2023-11-12T11:02:00Z' },
        ]
    },
    {
        id: 'conv-5',
        participant: users.find(u => u.id === 'user-6')!,
        messages: [
            { id: 'msg-5-1', senderId: 'user-6', text: 'Our contract is up for renewal next month. Can we discuss pricing?', timestamp: '2023-11-13T15:20:00Z' },
        ]
    }
]
