'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Target, Handshake, Users, ShieldCheck, Cpu, ArrowRight, Linkedin, Twitter, Edit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import type { HomepageContent } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

const leadershipTeam = [
    {
        name: "Dwight Nelson",
        title: "President and CEO",
        bio: "Dwight is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $125M in revenue growth at leading companies.",
        imageUrl: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&auto=format&fit=crop",
        imageHint: "seasoned male executive portrait"
    },
    {
        name: "Cheryl Davis",
        title: "EVP Business Development",
        bio: "Cheryl leads our strategic partnership initiatives, bringing over 15 years of industry-leading experience in market expansion and vendor relations.",
        imageUrl: "https://images.unsplash.com/photo-1567532300605-47e05d4505f5?q=80&w=800&auto=format&fit=crop",
        imageHint: "professional black female executive"
    },
    {
        name: "Tammy Ballowe",
        title: "Chief Operating Officer",
        bio: "Tammy oversees our global operations and service delivery framework, ensuring seamless execution and platform reliability for all ecosystem partners.",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
        imageHint: "professional woman portrait"
    },
    {
        name: "Ernie Lee",
        title: "Chief Financial Officer",
        bio: "Ernie oversees our financial strategy and marketplace economics, ensuring sustainable growth and value for our partners and clients.",
        imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
        imageHint: "male professional portrait"
    }
];

export default function AboutPage() {
  const { user, profile } = useUser();
  const firestore = useFirestore();
  const { language } = useLanguage();
  const t = translations[language];
  const isUserAdmin = !!(user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com'));

  const aboutImageQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'aboutUsHeroImage') : null), [firestore]);
  const { data: aboutImageData, isLoading: isLoadingAboutImage } = useDoc<HomepageContent>(aboutImageQuery);

  const defaultAboutImage = {
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    imageHint: "team meeting"
  };

  const aboutContent = aboutImageData || defaultAboutImage;

  return (
    <div className="flex flex-col gap-16 max-w-6xl mx-auto pb-24">
        {/* Modern Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-card border shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-0 items-center">
                <div className="p-8 md:p-16 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                        <Target className="h-3 w-3" />
                        {t.about.title}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black font-headline tracking-tight leading-tight text-foreground">
                        {t.about.headlineStart} <span className="text-primary italic">{t.about.headlineHighlight}</span> {t.about.headlineEnd}
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                        Letnix delivers end-to-end telecommunications and security solutions through deep industry expertise and AI-driven execution.
                    </p>
                </div>
                <div className="relative h-64 lg:h-full w-full min-h-[400px]">
                     {isLoadingAboutImage ? (
                        <Skeleton className="h-full w-full" />
                     ) : (
                        <Image 
                            src={aboutContent.imageUrl} 
                            alt={aboutContent.imageHint} 
                            fill 
                            className="object-cover" 
                            data-ai-hint={aboutContent.imageHint} 
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                     )}
                     <div className="absolute inset-0 bg-gradient-to-r from-card lg:from-transparent to-transparent" />
                </div>
            </div>
        </section>
      
        {/* Mission & Values */}
        <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <div className="bg-primary/10 p-4 rounded-2xl w-fit mb-4">
                        <Target className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-black font-headline">{t.about.missionTitle}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed font-medium">
                    {t.about.missionText}
                </CardContent>
            </Card>
            <Card className="bg-secondary/5 border-secondary/20">
                <CardHeader>
                    <div className="bg-secondary/10 p-4 rounded-2xl w-fit mb-4">
                        <ShieldCheck className="h-8 w-8 text-chart-2" />
                    </div>
                    <CardTitle className="text-2xl font-black font-headline">{t.about.commitmentTitle}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed font-medium">
                    {t.about.commitmentText}
                </CardContent>
            </Card>
        </div>

        {/* Executive Team */}
        <section className="space-y-12">
            <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-black font-headline uppercase italic tracking-tight text-foreground">{t.about.teamTitle}</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">Our team brings over 75 years of combined experience in driving technology innovation and revenue growth.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {leadershipTeam.map((member) => (
                    <Card key={member.name} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-white/5 bg-[#0A0A0A] backdrop-blur-sm">
                        <div className="relative aspect-[4/5] w-full grayscale group-hover:grayscale-0 transition-all duration-500">
                            <Image 
                                src={member.imageUrl} 
                                alt={member.name} 
                                fill 
                                className="object-cover object-top" 
                                data-ai-hint={member.imageHint} 
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                        </div>
                        <CardHeader className="pb-2 px-6 pt-6">
                            <CardTitle className="text-lg font-bold font-headline uppercase tracking-tight text-white">{member.name}</CardTitle>
                            <CardDescription className="text-primary font-bold uppercase tracking-widest text-[9px] mt-1">{member.title}</CardDescription>
                        </CardHeader>
                        <CardContent className="px-6 pb-6">
                            <p className="text-[11px] text-muted-foreground leading-relaxed font-medium italic">&quot;{member.bio}&quot;</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>

        {/* Global Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
                { label: "Combined Experience", value: "75+ Years", icon: Award, color: "text-chart-1" },
                { label: "Revenue Driven", value: "$125M+", icon: Cpu, color: "text-chart-3" },
                { label: "Global Partners", value: "1,000+", icon: Handshake, color: "text-chart-2" },
                { label: "Success Stories", value: "500+", icon: Users, color: "text-chart-4" },
            ].map((stat) => {
                const StatIcon = stat.icon;
                return (
                    <Card key={stat.label} className="text-center py-8 bg-card/30 border-white/5">
                        <CardContent className="space-y-2">
                            <StatIcon className={cn("h-10 w-10 mx-auto mb-2", stat.color)} />
                            <div className="text-3xl font-black font-headline italic">{stat.value}</div>
                            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{stat.label}</div>
                        </CardContent>
                    </Card>
                );
            })}
        </section>
        
        {/* Footer CTA */}
        <section className="text-center py-16 bg-muted/20 rounded-3xl border border-white/5">
            <h2 className="text-3xl font-black font-headline uppercase italic mb-6">Ready to transform your technology stack?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="h-14 px-8 font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20">
                    <Link href="/contact">Consult with an Expert <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <div className="flex items-center gap-2 justify-center">
                    <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 border-primary/20">
                        <Link href="https://www.linkedin.com/company/volicron/" target="_blank"><Linkedin className="h-4 w-4" /></Link>
                    </Button>
                    <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 border-primary/20">
                        <Link href="#"><Twitter className="h-4 w-4" /></Link>
                    </Button>
                </div>
            </div>
        </section>

        {isUserAdmin && (
            <div className="fixed bottom-4 right-24 z-50">
                <Button asChild size="icon" className="h-12 w-12 shadow-2xl rounded-full border-2">
                    <Link href="/dashboard/admin/homepage">
                        <Edit className="h-5 w-5" />
                        <span className="sr-only">Edit Page Content</span>
                    </Link>
                </Button>
            </div>
        )}
    </div>
  );
}
