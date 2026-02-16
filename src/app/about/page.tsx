
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Target, GitCommit, Handshake, Users, ShieldCheck, Cpu, ArrowRight, Linkedin, Facebook, Instagram, Twitter, Edit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import CompanyLogo from "@/components/company-logo";
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import type { HomepageContent } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const leadershipTeam = [
    {
        name: "Dwight Nelson",
        title: "President and CEO",
        bio: "Dwight is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $125M in revenue growth at leading companies, including IBM, MCI, and Verizon.",
        imageUrl: "https://storage.googleapis.com/project-sparkle/v1/user_request_images/1d47155d-1638-4344-95a9-346d14878a87.jpeg",
        imageHint: "male CEO portrait"
    },
    {
        name: "Cheryl Davis",
        title: "EVP Business Development",
        bio: "Cheryl is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $15M in revenue growth at leading companies, including IBM, MCI, and Verizon.",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
        imageHint: "female executive portrait"
    },
    {
        name: "Ernie Lee",
        title: "Chief Financial Officer",
        bio: "Ernie is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $20M in revenue growth at leading companies, including IBM, MCI, and Verizon.",
        imageUrl: "https://images.unsplash.com/photo-1590086782792-42dd2350140d?q=80&w=800&auto=format&fit=crop",
        imageHint: "male CFO portrait"
    },
    {
        name: "Rob Guastucci",
        title: "EVP Customer Experience",
        bio: "Rob is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $5M in revenue growth at leading companies, including IBM, MCI, and Verizon.",
        imageUrl: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=800&auto=format&fit=crop",
        imageHint: "professional man portrait"
    },
    {
        name: "Tammy Ballowe",
        title: "EVP Operations",
        bio: "Tammy is a seasoned leader with extensive experience in technology sales, consulting, and entrepreneurship. He has driven over $10M in revenue growth at leading companies, including IBM, MCI, and Verizon.",
        imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
        imageHint: "professional woman portrait"
    }
];


export default function AboutPage() {
  const { user, profile } = useUser();
  const firestore = useFirestore();
  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  const aboutImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'aboutUsHeroImage') : null, [firestore]);
  const { data: aboutImageData, isLoading: isLoadingAboutImage } = useDoc<HomepageContent>(aboutImageQuery);

  const defaultAboutImage = {
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    imageHint: "team meeting"
  };

  const aboutContent = aboutImageData || defaultAboutImage;

  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto">
        <section className="bg-card p-4 sm:p-8 rounded-xl shadow-lg border">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center md:text-left">
                    <div className="inline-block">
                      <CompanyLogo subtitleClassName="text-muted-foreground" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground">
                        Your Trusted Partner in Technology Solutions
                    </h1>
                </div>
                <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[250px]">
                     {isLoadingAboutImage ? <Skeleton className="h-full w-full"/> : (
                        <Image src={aboutContent.imageUrl} alt={aboutContent.imageHint} fill className="object-cover" data-ai-hint={aboutContent.imageHint} />
                     )}
                </div>
            </div>
        </section>
      
        <section>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Target className="h-8 w-8 text-primary"/>
                        <CardTitle className="text-3xl">Our Mission</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-lg text-muted-foreground">
                        Letnix delivers end-to-end telecommunications and security solutions through deep industry expertise and hands-on execution. We guide clients from design to deployment, simplifying complex technology decisions while strengthening security and enabling digital transformation—so you stay competitive and focused on your core business.
                    </div>
                </CardContent>
            </Card>
        </section>

        <section className="text-center">
            <h2 className="text-3xl font-bold mb-8">Why Letnix?</h2>
            <div className="grid md:grid-cols-2 gap-8">
                 <Card>
                    <CardHeader className="items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-3">
                            <Award className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>75+ Years of Combined Experience</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">We help organizations solve complex challenges through customer-centric, revenue-driven strategies. We align technology, teams, and vision to drive measurable results in a fast-moving tech landscape.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="items-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-3">
                            <Handshake className="h-8 w-8 text-primary" />
                        </div>
                        <CardTitle>A Consultative Approach</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Our approach bridges the gap between business goals, IT strategy, and technology, clearly demonstrating ROI and ensuring solutions are tailored to your real-world challenges.</p>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section>
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <GitCommit className="h-8 w-8 text-primary"/>
                        <CardTitle className="text-3xl">Our Commitment</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="text-lg text-muted-foreground">
                        We identify and deliver the right solutions using proven and emerging technologies. Our consultative approach bridges the gap between business goals, IT strategy, and technology, clearly demonstrating ROI.
                    </div>
                </CardContent>
            </Card>
        </section>

        <section>
            <h2 className="text-3xl font-bold text-center mb-8">Executive Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {leadershipTeam.map((member) => (
                    <Card key={member.name} className="flex flex-col text-center items-center">
                        <CardHeader>
                            <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-primary/20">
                                <Image src={member.imageUrl} alt={member.name} width={128} height={128} className="object-cover" data-ai-hint={member.imageHint} />
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardTitle className="text-xl">{member.name}</CardTitle>
                            <CardDescription className="font-medium text-primary mt-1">{member.title}</CardDescription>
                            <p className="text-sm text-muted-foreground mt-3 text-left">{member.bio}</p>
                        </CardContent>
                    </Card>
                ))}
                 {/* This empty div is a trick to make the last item center on the last row if it's not full */}
                <div className="hidden lg:block"></div>
            </div>
        </section>


        <section className="grid md:grid-cols-3 gap-8">
             <Card>
                <CardHeader>
                    <Users className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>Trusted Advisor</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Our clients value our ability to listen, lead, and execute. We design tailored solutions that address real-world challenges, backed by strong communication, deep technical knowledge, and long-term partnership.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <ShieldCheck className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>The Letnix Value</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="flex flex-wrap gap-x-4 gap-y-2 justify-center">
                        <li className="flex items-center text-muted-foreground">
                            <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                            Competitive market pricing
                        </li>
                        <li className="flex items-center text-muted-foreground">
                            <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                            Enterprise-grade expertise
                        </li>
                        <li className="flex items-center text-muted-foreground">
                            <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                            Scalable, secure solutions
                        </li>
                    </ul>
                </CardContent>
            </Card>
             <Card className="bg-primary/10 border-primary">
                <CardHeader>
                    <Cpu className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>LetnixAI</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Our AI engine searches thousands of partners to find the best-fit solutions for you. We predict needs, simplify decisions, and bring a consumer-grade experience to enterprise IT.</p>
                </CardContent>
            </Card>
        </section>
        
        <section>
            <Card className="text-center">
                <CardHeader>
                    <CardTitle>Connect With Us</CardTitle>
                    <CardDescription>Follow our journey and stay updated on the latest in the IT marketplace.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center gap-4">
                     <Button asChild variant="outline" size="icon">
                        <Link href="https://www.linkedin.com/company/volicron/?viewAsMember=true" target="_blank" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
                    </Button>
                     <Button asChild variant="outline" size="icon">
                        <Link href="#" target="_blank" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                    </Button>
                     <Button asChild variant="outline" size="icon">
                        <Link href="#" target="_blank" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                    </Button>
                     <Button asChild variant="outline" size="icon">
                        <Link href="#" target="_blank" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                    </Button>
                </CardContent>
                <CardContent>
                     <Button asChild>
                        <Link href="/contact">Contact Us Today <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardContent>
            </Card>
        </section>

        {isUserAdmin && (
            <div className="fixed bottom-4 right-24 z-50">
                <Button asChild size="icon">
                    <Link href="/dashboard/admin/homepage">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit Page Content</span>
                    </Link>
                </Button>
            </div>
        )}
    </div>
  );
}
    