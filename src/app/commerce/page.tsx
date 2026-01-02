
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
import { ShoppingCart, Trash2, PlusCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

// Mock data for cart items
const initialCartItems = [
  {
    id: 'service-11',
    name: 'Managed Detection and Response (MDR)',
    provider: 'SentinelOne',
    price: 15, // Price per user
    quantity: 1000,
    imageUrl: 'https://picsum.photos/seed/11/100/100',
    imageHint: 'security dashboard'
  },
];

// Mock data for AI recommended services and providers
const recommendedServices = [
    {
        serviceName: "VoIP Solutions",
        providers: [
            { id: 'service-13-ringcentral', name: 'RingCentral', price: 25, imageUrl: 'https://picsum.photos/seed/13/100/100', imageHint: 'office phone' },
            { id: 'service-13-zoom', name: 'Zoom', price: 22, imageUrl: 'https://picsum.photos/seed/16/100/100', imageHint: 'video conference' },
            { id: 'service-13-webex', name: 'Cisco Webex', price: 28, imageUrl: 'https://picsum.photos/seed/17/100/100', imageHint: 'team collaboration' },
        ]
    }
];

export default function CommerceSpacePage() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleAddToCart = (service: any, provider: any, quantity: number) => {
    // This is a mock implementation. In a real app, this would be more robust.
    const newItem = {
        id: provider.id,
        name: service.serviceName,
        provider: provider.name,
        price: provider.price,
        quantity: quantity,
        imageUrl: provider.imageUrl,
        imageHint: provider.imageHint,
    };
    setCartItems([...cartItems, newItem]);
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  return (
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
                <CardTitle>AI Recommended Services</CardTitle>
                <CardDescription>Select from providers matched by our AI tool.</CardDescription>
            </CardHeader>
            <CardContent>
               {recommendedServices.map(service => (
                   <RecommendedServiceRow key={service.serviceName} service={service} onAddToCart={handleAddToCart} />
               ))}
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
              <Button className="w-full" size="lg">Initiate Contract Documents</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}


function RecommendedServiceRow({ service, onAddToCart }: { service: any, onAddToCart: Function }) {
    const [selectedProviderId, setSelectedProviderId] = useState('');
    const [quantity, setQuantity] = useState(1);

    const selectedProvider = service.providers.find((p:any) => p.id === selectedProviderId);

    const handleAddClick = () => {
        if (selectedProvider) {
            onAddToCart(service, selectedProvider, quantity);
        }
    }

    return (
        <div className="flex items-center gap-4 py-4 border-b last:border-none">
            <div className="flex-1">
                <h4 className="font-medium">{service.serviceName}</h4>
            </div>
            <div className="w-[180px]">
                <Select onValueChange={setSelectedProviderId}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select Provider" />
                    </SelectTrigger>
                    <SelectContent>
                        {service.providers.map((p:any) => (
                            <SelectItem key={p.id} value={p.id}>
                                {p.name} (${p.price})
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="w-24">
                <Input type="number" min="1" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value, 10))} placeholder="Qty" />
            </div>
            <Button size="icon" variant="ghost" onClick={handleAddClick} disabled={!selectedProviderId}>
                <PlusCircle className="h-5 w-5 text-primary" />
            </Button>
        </div>
    )
}

    
