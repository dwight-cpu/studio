'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Phone, Briefcase, Loader2, Building, Edit, MapPin, Award, Star } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { UserProfile } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const getInitials = (name: string | null | undefined): string => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return name.substring(0, 1).toUpperCase();
};

const mockSkills = ['Cloud Architecture', 'Network Security', 'Project Management', 'VoIP Solutions', 'SD-WAN', 'SASE'];
const mockPortfolio = [
    { title: 'Enterprise Cloud Migration', description: 'Led the successful migration of a 500-employee company from on-premise servers to a hybrid AWS environment, reducing operational costs by 20%.', imageUrl: 'https://source.unsplash.com/random/600x400/?cloud,server&sig=p1', imageHint: 'cloud infrastructure' },
    { title: 'Global SD-WAN Deployment', description: 'Designed and deployed a secure SD-WAN solution for a retail chain with 150+ locations, improving application performance and network reliability.', imageUrl: 'https://source.unsplash.com/random/600x400/?network,diagram&sig=p2', imageHint: 'network diagram' }
];

export default function ProfilePage() {
  const { user, profile, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [details, setDetails] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isUserLoading) {
      return; 
    }
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(false);

    async function fetchProfileDetails() {
      if (!firestore) return;
      
      const userDocRef = doc(firestore, 'users', user.uid);
      try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          setDetails(docSnap.data() as UserProfile);
        } else {
          console.log("No detailed profile document found for user.");
        }
      } catch (error) {
        console.error("Error fetching user profile details:", error);
      }
    }

    fetchProfileDetails();
  }, [user, isUserLoading, router, firestore]);
  
  if (isLoading || isUserLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <CardTitle>Not Logged In</CardTitle>
            <CardDescription>Please log in to view your profile.</CardDescription>
        </div>
    );
  }

  const isSeller = profile?.role === 'Seller' || profile?.role === 'Admin';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BackButton />
      <Card>
        <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 border-4 border-primary">
                <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.email}.png`} alt={user.displayName || ''} />
                <AvatarFallback className="text-3xl">{getInitials(user.displayName)}</AvatarFallback>
            </Avatar>
          <CardTitle className="mt-4 text-3xl">{user.displayName || "No Name"}</CardTitle>
          {details && (
            <CardDescription className="text-base">{details.title} at {details.companyName}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="border-t pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-primary shrink-0"/>
                    <span className="text-muted-foreground truncate">{user.email || 'No email provided'}</span>
                </div>
                 {details?.phoneNumber && (
                    <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-primary shrink-0"/>
                        <span className="text-muted-foreground">{details.phoneNumber}</span>
                    </div>
                )}
                 <div className="flex items-center gap-4">
                    <Building className="h-5 w-5 text-primary shrink-0"/>
                    <span className="text-muted-foreground">{details?.companyName || 'N/A'}</span>
                </div>
                 {details?.location && (
                    <div className="flex items-center gap-4">
                        <MapPin className="h-5 w-5 text-primary shrink-0"/>
                        <span className="text-muted-foreground">{details.location}</span>
                    </div>
                )}
            </div>
        </CardContent>
        <CardFooter>
            <Button asChild className="w-full sm:w-auto">
                <Link href="/profile/edit">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                </Link>
            </Button>
        </CardFooter>
      </Card>
      
      {isSeller && (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Award className="text-primary"/> Skills & Expertise</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {mockSkills.map(skill => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Briefcase className="text-primary"/> Portfolio</CardTitle>
                    <CardDescription>A showcase of completed projects and success stories.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    {mockPortfolio.map(project => (
                        <Card key={project.title}>
                            <CardHeader className="p-0">
                                <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                                    <Image src={project.imageUrl} alt={project.title} fill className="object-cover" data-ai-hint={project.imageHint}/>
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <h3 className="font-semibold">{project.title}</h3>
                                <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
      )}

    </div>
  );
}
