'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Phone, Briefcase, Loader2, Building, Edit, MapPin, Award, ShieldCheck, User } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { RoleBadge } from '@/components/admin/role-badge';
import { cn } from '@/lib/utils';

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
    { title: 'Enterprise Cloud Migration', description: 'Led the successful migration of a 500-employee company from on-premise servers to a hybrid AWS environment, reducing operational costs by 20%.', imageUrl: 'https://picsum.photos/seed/p1/600/400', imageHint: 'cloud infrastructure' },
    { title: 'Global SD-WAN Deployment', description: 'Designed and deployed a secure SD-WAN solution for a retail chain with 150+ locations, improving application performance and network reliability.', imageUrl: 'https://picsum.photos/seed/p2/600/400', imageHint: 'network diagram' }
];

export default function ProfilePage() {
  const { user, profile, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);
  
  if (isUserLoading) {
    return (
      <div className="flex h-[80vh] justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !profile) return null;

  const isSeller = profile.role === 'Seller' || profile.role === 'Admin';

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-24">
      <div className="flex items-center justify-between">
        <BackButton />
        <Button asChild variant="outline" size="sm" className="font-black uppercase tracking-widest text-[10px] h-9 px-4 border-primary/20">
            <Link href="/profile/edit">
                <Edit className="mr-2 h-3.5 w-3.5" />
                Edit Profile
            </Link>
        </Button>
      </div>

      <Card className="border-none shadow-2xl bg-card overflow-hidden">
        <div className="h-32 bg-primary/10 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
        </div>
        <CardHeader className="flex flex-col items-center text-center relative -mt-16 pb-8">
            <Avatar className="h-32 w-32 border-4 border-card shadow-2xl bg-card">
                <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.email}.png`} alt={user.displayName || ''} />
                <AvatarFallback className="text-4xl font-black">{getInitials(user.displayName)}</AvatarFallback>
            </Avatar>
            <div className="mt-6 space-y-2">
                <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none">{user.displayName || "Marketplace Identity"}</h1>
                <div className="flex items-center justify-center gap-2">
                    <RoleBadge role={profile.role} className="h-6 px-3 text-[10px] font-black uppercase tracking-widest" />
                    {profile.title && (
                        <>
                            <span className="text-muted-foreground/30">•</span>
                            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{profile.title}</span>
                        </>
                    )}
                </div>
            </div>
        </CardHeader>
        <CardContent className="px-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-muted/20 border border-white/5">
                {[
                    { icon: Mail, label: "Professional Email", value: user.email, color: "text-chart-1" },
                    { icon: Building, label: "Organization", value: profile.companyName || "Independent Professional", color: "text-chart-2" },
                    { icon: MapPin, label: "Home Base", value: profile.location || "Global Ecosystem", color: "text-chart-3" },
                    { icon: ShieldCheck, label: "Account Status", value: "Verified Identity", color: "text-chart-4" }
                ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                        <div className={cn("p-2 rounded-lg bg-background border border-white/5 shadow-inner", item.color)}>
                            <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{item.label}</p>
                            <p className="text-sm font-bold leading-tight">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
      
      {isSeller && (
        <div className="grid md:grid-cols-12 gap-8">
            <Card className="md:col-span-4 border-none shadow-xl bg-card">
                <CardHeader>
                    <CardTitle className="text-sm font-black uppercase tracking-[0.2em] flex items-center gap-2">
                        <Award className="h-4 w-4 text-primary"/>
                        Core Skills
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {(profile.skills || mockSkills).map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-primary/5 text-primary border-primary/10 font-bold uppercase text-[9px] px-2 py-0.5">{skill}</Badge>
                    ))}
                </CardContent>
            </Card>

            <div className="md:col-span-8 space-y-6">
                <div className="flex items-center gap-2 px-1">
                    <Briefcase className="h-5 w-5 text-primary"/>
                    <h2 className="text-xl font-black uppercase italic tracking-tight">Project Portfolio</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                    {(profile.portfolio || mockPortfolio).map(project => (
                        <Card key={project.title} className="overflow-hidden border-none shadow-xl bg-card hover:translate-y-[-4px] transition-transform">
                            <div className="relative aspect-video w-full overflow-hidden">
                                <Image src={project.imageUrl} alt={project.title} fill className="object-cover" data-ai-hint={project.imageHint}/>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3">
                                    <h3 className="font-bold text-white text-sm leading-tight drop-shadow-md">{project.title}</h3>
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
