
'use client';

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, PlusCircle, Link as LinkIcon } from 'lucide-react';
import { useState } from "react";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ContractDialog } from "./components/contract-dialog";
import { useToast } from "@/hooks/use-toast";

// Mock data for cart items
const initialCartItems = [
  {
    id: 'mdr-sentinelone',
    name: 'Managed Detection and Response (MDR)',
    provider: 'SentinelOne',
    price: 28, // Price per user
    quantity: 100,
    imageUrl: 'https://picsum.photos/seed/s1-mdr/100/100',
    imageHint: 'endpoint security'
  },
];

// Gartner Magic Quadrant Inspired Mock Data
const highestRatedProviders = [
    {
        categoryName: "SD-WAN",
        providers: [
            { id: 'sdwan-cisco', name: 'Cisco', url: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/sd-wan/index.html', price: 150, imageUrl: 'https://picsum.photos/seed/cisco/100/100', imageHint: 'network router' },
            { id: 'sdwan-fortinet', name: 'Fortinet', url: 'https://www.fortinet.com/products/sd-wan', price: 130, imageUrl: 'https://picsum.photos/seed/fortinet/100/100', imageHint: 'firewall security' },
            { id: 'sdwan-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/sase/sd-wan', price: 160, imageUrl: 'https://picsum.photos/seed/paloalto/100/100', imageHint: 'network security' },
            { id: 'sdwan-vmware', name: 'VMware', url: 'https://www.vmware.com/products/sd-wan.html', price: 145, imageUrl: 'https://picsum.photos/seed/vmware/100/100', imageHint: 'cloud networking' },
        ]
    },
    {
        categoryName: "Data Center Services",
        providers: [
            { id: 'dc-equinix', name: 'Equinix', url: 'https://www.equinix.com/services/data-centers', price: 5000, imageUrl: 'https://picsum.photos/seed/equinix/100/100', imageHint: 'server racks' },
            { id: 'dc-digital-realty', name: 'Digital Realty', url: 'https://www.digitalrealty.com/data-centers', price: 4800, imageUrl: 'https://picsum.photos/seed/digitalrealty/100/100', imageHint: 'data center' },
            { id: 'dc-ntt', name: 'NTT', url: 'https://services.global.ntt/en-us/services-and-products/data-center-services', price: 5200, imageUrl: 'https://picsum.photos/seed/ntt/100/100', imageHint: 'global network' },
        ]
    },
    {
        categoryName: "Cloud Hosting Services (IaaS & PaaS)",
        providers: [
            { id: 'cloud-aws', name: 'Amazon Web Services', url: 'https://aws.amazon.com/', price: 1000, imageUrl: 'https://picsum.photos/seed/aws/100/100', imageHint: 'cloud infrastructure' },
            { id: 'cloud-azure', name: 'Microsoft Azure', url: 'https://azure.microsoft.com/', price: 1100, imageUrl: 'https://picsum.photos/seed/azure/100/100', imageHint: 'cloud platform' },
            { id: 'cloud-gcp', name: 'Google Cloud', url: 'https://cloud.google.com/', price: 1050, imageUrl: 'https://picsum.photos/seed/gcp/100/100', imageHint: 'cloud services' },
        ]
    },
    {
        categoryName: "Dedicated Internet Access",
        providers: [
            { id: 'dia-att', name: 'AT&T', url: 'https://www.business.att.com/products/att-dedicated-internet.html', price: 600, imageUrl: 'https://picsum.photos/seed/att/100/100', imageHint: 'internet connection' },
            { id: 'dia-verizon', name: 'Verizon', url: 'https://www.verizon.com/business/products/networks/internet/dedicated-internet/', price: 650, imageUrl: 'https://picsum.photos/seed/verizon/100/100', imageHint: 'fiber optic' },
            { id: 'dia-lumen', name: 'Lumen', url: 'https://www.lumen.com/en-us/internet/dedicated-internet-access.html', price: 580, imageUrl: 'https://picsum.photos/seed/lumen/100/100', imageHint: 'business internet' },
        ]
    },
    {
        categoryName: "Broadband & Fixed Wireless Access",
        providers: [
            { id: 'bband-comcast', name: 'Comcast Business', url: 'https://business.comcast.com/learn/internet', price: 100, imageUrl: 'https://picsum.photos/seed/comcast/100/100', imageHint: 'broadband modem' },
            { id: 'fwa-tmobile', name: 'T-Mobile Business', url: 'https://www.t-mobile.com/business/solutions/internet-services', price: 50, imageUrl: 'https://picsum.photos/seed/tmobile/100/100', imageHint: '5g tower' },
        ]
    },
    {
        categoryName: "VoIP Solutions",
        providers: [
            { id: 'voip-ringcentral', name: 'RingCentral', url: 'https://www.ringcentral.com/', imageUrl: 'https://picsum.photos/seed/ringcentral/100/100', imageHint: 'office phone' },
            { id: 'voip-microsoft', name: 'Microsoft Teams', url: 'https://www.microsoft.com/en-us/microsoft-teams/phone', imageUrl: 'https://picsum.photos/seed/msteams/100/100', imageHint: 'video conference' },
            { id: 'voip-zoom', name: 'Zoom', url: 'https://zoom.us/phonet', imageUrl: 'https://picsum.photos/seed/zoom/100/100', imageHint: 'team collaboration' },
            { id: 'voip-cisco', name: 'Cisco Webex', url: 'https://www.webex.com/calling.html', imageUrl: 'https://picsum.photos/seed/webex/100/100', imageHint: 'business communication' },
        ]
    },
     {
        categoryName: "Contact Center",
        providers: [
            { id: 'cc-nice', name: 'NICE', url: 'https://www.nice.com/engage/contact-center', price: 100, imageUrl: 'https://picsum.photos/seed/nice/100/100', imageHint: 'customer service' },
            { id: 'cc-genesys', name: 'Genesys', url: 'https://www.genesys.com/cctr/contact-center-modernization', price: 95, imageUrl: 'https://picsum.photos/seed/genesys/100/100', imageHint: 'call center' },
            { id: 'cc-talkdesk', name: 'Talkdesk', url: 'https://www.talkdesk.com/', price: 90, imageUrl: 'https://picsum.photos/seed/talkdesk/100/100', imageHint: 'headset support' },
        ]
    },
     {
        categoryName: "Cloud Security Services (SSE)",
        providers: [
            { id: 'cloudsec-zscaler', name: 'Zscaler', url: 'https://www.zscaler.com/products/zscaler-internet-access', price: 50, imageUrl: 'https://picsum.photos/seed/zscaler/100/100', imageHint: 'cloud protection' },
            { id: 'cloudsec-paloalto-sse', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/prisma/cloud', price: 55, imageUrl: 'https://picsum.photos/seed/paloaltocloud/100/100', imageHint: 'cloud firewall' },
            { id: 'cloudsec-netskope', name: 'Netskope', url: 'https://www.netskope.com/platform/security-service-edge', price: 48, imageUrl: 'https://picsum.photos/seed/netskope/100/100', imageHint: 'network security' },
        ]
    },
    {
        categoryName: "Managed Detection and Response (MDR)",
        providers: [
            { id: 'mdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/services/managed-detection-response-mdr/', price: 25, imageUrl: 'https://picsum.photos/seed/crowdstrike/100/100', imageHint: 'threat detection' },
            { id: 'mdr-redcanary', name: 'Red Canary', url: 'https://redcanary.com/products/managed-detection-and-response/', price: 30, imageUrl: 'https://picsum.photos/seed/redcanary/100/100', imageHint: 'security monitoring' },
            { id: 'mdr-sentinelone', name: 'SentinelOne', url: 'https://www.sentinelone.com/services/vigilance-mdr/', price: 28, imageUrl: 'https://picsum.photos/seed/s1-mdr/100/100', imageHint: 'endpoint security' },
        ]
    },
    {
        categoryName: "Extended Detection and Response (XDR)",
        providers: [
            { id: 'xdr-paloalto', name: 'Palo Alto Networks', url: 'https://www.paloaltonetworks.com/cortex/cortex-xdr', price: 40, imageUrl: 'https://picsum.photos/seed/paloalto-xdr/100/100', imageHint: 'cyber defense' },
            { id: 'xdr-crowdstrike', name: 'CrowdStrike', url: 'https://www.crowdstrike.com/falcon-platform/falcon-xdr-module/', price: 45, imageUrl: 'https://picsum.photos/seed/crowdstrike-xdr/100/100', imageHint: 'security platform' },
            { id: 'xdr-trendmicro', name: 'Trend Micro', url: 'https://www.trendmicro.com/en_us/business/products/detection-response/xdr.html', price: 38, imageUrl: 'https://picsum.photos/seed/trendmicro/100/100', imageHint: 'network analysis' },
        ]
    },
];

export default function CommerceSpacePage() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const { toast } = useToast();

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleQuantityChange = (providerId: string, quantity: number) => {
    setQuantities(prev => ({...prev, [providerId]: quantity}));
  }

  const handleAddToCart = (category: any, provider: any) => {
    const quantity = quantities[provider.id] || 1;
    if (quantity <= 0) return;

    const newItem = {
        id: provider.id,
        name: category.categoryName,
        provider: provider.name,
        price: provider.price || 0,
        quantity: quantity,
        imageUrl: provider.imageUrl,
        imageHint: provider.imageHint,
    };
    setCartItems([...cartItems, newItem]);
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  const handleRequestSent = () => {
    setIsContractDialogOpen(false);
    toast({
        title: "Request Sent",
        description: "Your contract request has been sent to the provider(s).",
    })
  }

  return (
    <>
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <ShoppingCart className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Commerce Space</h1>
          <p className="text-muted-foreground mt-1">
            Order services and initiate contracts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
                <CardTitle>Highest Rated Technology Providers</CardTitle>
                <CardDescription>Select from Gartner Magic Quadrant leaders.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {highestRatedProviders.map(category => (
                        <AccordionItem value={category.categoryName} key={category.categoryName}>
                            <AccordionTrigger className="text-lg font-medium">{category.categoryName}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4 pt-2">
                                {category.providers.map(provider => (
                                    <ProviderCard 
                                        key={provider.id} 
                                        provider={provider} 
                                        category={category}
                                        onAddToCart={handleAddToCart}
                                        quantity={quantities[provider.id] || 1}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
          </Card>
        
          <Card>
            <CardHeader>
              <CardTitle>Shopping Cart</CardTitle>
              <CardDescription>
                You have {cartItems.length} items in your cart.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Product</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead className="w-[120px]">Quantity</TableHead>
                    <TableHead className="text-right">Unit Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="rounded-md object-cover"
                          data-ai-hint={item.imageHint}
                        />
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Provider: {item.provider}</p>
                      </TableCell>
                      <TableCell>
                        <Input type="number" value={item.quantity} className="w-24" readOnly />
                      </TableCell>
                      <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                      <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveFromCart(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={() => setIsContractDialogOpen(true)} disabled={cartItems.length === 0}>Initiate Contract Documents</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
    <ContractDialog 
        isOpen={isContractDialogOpen}
        onClose={() => setIsContractDialogOpen(false)}
        cartItems={cartItems}
        total={total}
        onSendRequest={handleRequestSent}
    />
    </>
  );
}

function ProviderCard({ provider, category, onAddToCart, quantity, onQuantityChange }: { provider: any, category: any, onAddToCart: Function, quantity: number, onQuantityChange: (id: string, q: number) => void }) {
    return (
        <Card className="flex items-center p-4 gap-4">
             <Image
                src={provider.imageUrl}
                alt={provider.name}
                width={50}
                height={50}
                className="rounded-md"
                data-ai-hint={provider.imageHint}
              />
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{provider.name}</h4>
                    <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                        <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                    </Link>
                </div>
                 {provider.price && <p className="text-sm text-muted-foreground">${provider.price}/user</p>}
            </div>
            <div className="flex items-center gap-2">
                <Input 
                    type="number" 
                    min="1" 
                    value={quantity} 
                    onChange={(e) => onQuantityChange(provider.id, parseInt(e.target.value, 10))} 
                    placeholder="Qty" 
                    className="w-20"
                />
                <Button size="icon" variant="ghost" onClick={() => onAddToCart(category, provider)}>
                    <PlusCircle className="h-5 w-5 text-primary" />
                </Button>
            </div>
        </Card>
    );
}

