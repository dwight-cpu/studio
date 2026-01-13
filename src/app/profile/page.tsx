
'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Phone, Briefcase, Loader2, Building, Edit, MapPin } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface UserProfileDetails {
  title: string;
  companyName: string;
  phoneNumber?: string;
  location?: string;
}

const getInitials = (name: string | null | undefined): string => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return name.substring(0, 1).toUpperCase();
};

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [details, setDetails] = useState<UserProfileDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isUserLoading) {
      return; 
    }
    if (!user) {
      router.push('/login');
      return;
    }

    // Immediately stop loading if the user object is available but details aren't fetched yet.
    // The main user data is already present.
    setIsLoading(false);

    async function fetchProfileDetails() {
      if (!firestore) return;
      
      const userDocRef = doc(firestore, 'users', user.uid);
      try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setDetails({
            title: data.title || 'N/A',
            companyName: data.companyName || 'N/A',
            phoneNumber: data.phoneNumber,
            location: data.location,
          });
        } else {
          console.log("No detailed profile document found for user.");
          setDetails({ title: 'N/A', companyName: 'N/A' });
        }
      } catch (error) {
        console.error("Error fetching user profile details:", error);
        setDetails({ title: 'N/A', companyName: 'N/A' });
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
    // This case should be handled by the redirect, but as a fallback:
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <CardTitle>Not Logged In</CardTitle>
            <CardDescription>Please log in to view your profile.</CardDescription>
        </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <BackButton />
      <Card>
        <CardHeader className="text-center">
            <div className="flex justify-center">
                <Avatar className="h-24 w-24 border-4 border-primary">
                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || ''} />
                    <AvatarFallback className="text-3xl">{getInitials(user.displayName)}</AvatarFallback>
                </Avatar>
            </div>
          <CardTitle className="mt-4 text-3xl">{user.displayName || "No Name"}</CardTitle>
          {details && (
            <CardDescription>{details.title} at {details.companyName}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary"/>
                <span className="text-muted-foreground">{user.email || 'No email provided'}</span>
            </div>
            {details ? (
              <>
                {details.phoneNumber && (
                    <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-primary"/>
                        <span className="text-muted-foreground">{details.phoneNumber}</span>
                    </div>
                )}
                 <div className="flex items-center gap-4">
                    <Briefcase className="h-5 w-5 text-primary"/>
                    <span className="text-muted-foreground">{details.title}</span>
                </div>
                 <div className="flex items-center gap-4">
                    <Building className="h-5 w-5 text-primary"/>
                    <span className="text-muted-foreground">{details.companyName}</span>
                </div>
                 {details.location && (
                    <div className="flex items-center gap-4">
                        <MapPin className="h-5 w-5 text-primary"/>
                        <span className="text-muted-foreground">{details.location}</span>
                    </div>
                )}
              </>
            ) : (
                 <div className="flex justify-center items-center h-24">
                    <Loader2 className="h-6 w-6 animate-spin" />
                 </div>
            )}
        </CardContent>
        <CardFooter>
            <Button asChild className="w-full">
                <Link href="/profile/edit">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
