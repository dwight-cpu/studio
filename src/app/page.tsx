import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import type { Service } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return name.substring(0, 1).toUpperCase();
};

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/services/${service.id}`} passHref>
          <div className="relative h-48 w-full">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <p className="text-sm text-muted-foreground">{service.category}</p>
        <CardTitle className="mt-1 text-lg font-semibold line-clamp-2">{service.title}</CardTitle>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{service.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
                <AvatarImage src={service.seller.avatarUrl} alt={service.seller.name} />
                <AvatarFallback>{getInitials(service.seller.name)}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{service.seller.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="font-bold">{service.rating}</span>
          <span className="text-sm text-muted-foreground">({service.reviews})</span>
        </div>
      </CardFooter>
      <div className="p-4 pt-0">
        <Link href={`/services/${service.id}`} className="w-full" passHref>
          <Button className="w-full">View Service</Button>
        </Link>
      </div>
    </Card>
  );
}

export default function ServicesPage() {
  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Browse Technology Services</h1>
        <p className="text-muted-foreground mt-1">Find the perfect IT service for your needs.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search services..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category.toLowerCase().replace(/ /g, '-')}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Sort by rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="highest">Highest Rating</SelectItem>
            <SelectItem value="lowest">Lowest Rating</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
