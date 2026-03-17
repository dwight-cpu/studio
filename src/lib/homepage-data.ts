import type { HomepageFeaturedCategory, Testimonial } from './types';

export const defaultFeaturedCategories: Omit<HomepageFeaturedCategory, 'id' | 'order'>[] = [
    { name: 'SD-WAN', icon: 'Globe', color: 'text-chart-1' },
    { name: 'Computers', icon: 'Monitor', color: 'text-chart-2' },
    { name: 'Accounts Payable', icon: 'Calculator', color: 'text-chart-3' },
    { name: 'Cloud Storage', icon: 'HardDrive', color: 'text-chart-4' },
    { name: 'UCaaS', icon: 'PhoneCall', color: 'text-chart-5' },
    { name: 'Cloud Security Services (SSE)', icon: 'Shield', color: 'text-chart-1' },
];

export const defaultTestimonials: Omit<Testimonial, 'id'>[] = [
  {
    name: "Sarah Johnson",
    title: "IT Director, Innovate Corp",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    imageHint: "professional woman portrait",
    testimonial: "Letnix's marketplace transformed how we source IT services. The AI matchmaking connected us with the perfect partner for our SD-WAN deployment, saving us weeks of research."
  },
  {
    name: "Michael Chen",
    title: "CTO, Future Forward Inc.",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop",
    imageHint: "male executive portrait",
    testimonial: "The platform is incredibly intuitive. We found a highly-qualified security provider in days, not months. The streamlined process is a game-changer for our procurement team."
  },
  {
    name: "Jessica Rodriguez",
    title: "Operations Manager, Global Logistics",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    imageHint: "female executive portrait",
    testimonial: "As a partner, Letnix has been a game-changer for our business. We've gained access to qualified leads that we wouldn't have found otherwise. The platform is a true growth engine."
  }
];
