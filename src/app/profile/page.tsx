
'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User as UserIcon, Building, Mail, Phone, Briefcase, Loader2 } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useRouter } from 'next/navigation';

interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  title: string;
  companyName: string;
  phoneNumber?: string;
}

const getInitials = (name: string) => {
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
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);

  useEffect(() => {
    // Wait until the initial user loading is complete
    if (isUserLoading) {
      return; 
    }
    
    // If loading is done and there's no user, redirect to login
    if (!user) {
      router.push('/login');
      return;
    }

    // Now that we have a user, fetch the profile
    async function fetchProfile() {
      if (!userDocRef) return;
      try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          console.log("No such document!");
          setProfile(null); // Explicitly set to null if not found
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        setProfile(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfile();
  }, [user, isUserLoading, router, userDocRef]);
  
  if (isLoading || isUserLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <CardTitle>Profile Not Found</CardTitle>
            <CardDescription>We couldn't find your profile data.</CardDescription>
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
                    <AvatarImage src={user?.photoURL || ''} alt={profile.displayName} />
                    <AvatarFallback className="text-3xl">{getInitials(profile.displayName)}</AvatarFallback>
                </Avatar>
            </div>
          <CardTitle className="mt-4 text-3xl">{profile.displayName}</CardTitle>
          <CardDescription>{profile.title} at {profile.companyName}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary"/>
                <span className="text-muted-foreground">{profile.email}</span>
            </div>
            {profile.phoneNumber && (
                <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary"/>
                    <span className="text-muted-foreground">{profile.phoneNumber}</span>
                </div>
            )}
             <div className="flex items-center gap-4">
                <Briefcase className="h-5 w-5 text-primary"/>
                <span className="text-muted-foreground">{profile.title}</span>
            </div>
             <div className="flex items-center gap-4">
                <Building className="h-5 w-5 text-primary"/>
                <span className="text-muted-foreground">{profile.companyName}</span>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
