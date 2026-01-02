
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import type { Service } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('');

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl">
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
        <p className="text-sm text-primary font-semibold">{service.category}</p>
        <CardTitle className="mt-1 text-lg font-bold line-clamp-2">{service.title}</CardTitle>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3 h-[60px]">{service.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-2 flex-col items-start gap-4">
        <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
                <AvatarImage src={service.seller.avatarUrl} alt={service.seller.name} />
                <AvatarFallback>{getInitials(service.seller.name)}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{service.seller.name}</span>
        </div>
        <div className="w-full flex justify-between items-center">
            <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span className="font-bold">{service.rating}</span>
                <span className="text-sm text-muted-foreground">({service.reviews})</span>
            </div>
            <Link href={`/services/${service.id}`} className="w-fit" passHref>
                <Button variant="secondary">
                    View <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

export default function ServicesPage() {
  const categories = [...new Set(services.map(s => s.category))];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight">Browse Technology Services</h1>
        <p className="text-muted-foreground mt-2 text-lg">Find the perfect IT service for your business needs.</p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search services..." className="pl-10 h-11 text-base" />
            </div>
            <Select>
            <SelectTrigger className="w-full md:w-[200px] h-11 text-base">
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
            <SelectTrigger className="w-full md:w-[180px] h-11 text-base">
                <SelectValue placeholder="Sort by rating" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="highest">Highest Rating</SelectItem>
                <SelectItem value="lowest">Lowest Rating</SelectItem>
            </SelectContent>
            </Select>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
