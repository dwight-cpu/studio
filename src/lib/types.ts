export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  isSeller: boolean;
};

export type ServiceCategory = 'Cloud Solutions' | 'Cybersecurity' | 'Software Development' | 'Data Analytics' | 'IT Support' | 'Mobile Development' | 'Connectivity';

export type Service = {
  id: string;
  seller: User;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  imageHint: string;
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
