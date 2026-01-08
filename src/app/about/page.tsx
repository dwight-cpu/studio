
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Target, GitCommit, Handshake, Users, ShieldCheck, Cpu, ArrowRight, Linkedin, Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto">
        <section className="bg-card p-4 sm:p-8 rounded-xl shadow-lg border">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center md:text-left">
                    <p className="text-lg font-semibold text-primary">About Volicron</p>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground">
                        Your Trusted Partner in Technology Solutions
                    </h1>
                </div>
                <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[250px]">
                     <Image src="https://picsum.photos/seed/about-us-hero/800/600" alt="Team Collaboration" fill className="object-cover" data-ai-hint="team meeting" />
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
                    <p className="text-lg text-muted-foreground">
                        Volicron delivers end-to-end telecommunications and security solutions through deep industry expertise and hands-on execution. We guide clients from design to deployment, simplifying complex technology decisions while strengthening security and enabling digital transformation—so you stay competitive and focused on your core business.
                    </p>
                </CardContent>
            </Card>
        </section>

        <section className="text-center">
            <h2 className="text-3xl font-bold mb-8">Why Volicron?</h2>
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
                    <p className="text-lg text-muted-foreground mb-6">
                        We identify and deliver the right solutions using proven and emerging technologies. Our expertise spans a wide range of critical IT domains to provide comprehensive, future-proof results.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {['Dedicated Internet', 'PIP', 'SD-WAN', 'Ethernet', 'Fiber', 'UC&C', 'Security', 'Cloud', 'Colocation', '5G'].map(tech => (
                            <div key={tech} className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">{tech}</div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </section>

        <section className="grid md:grid-cols-3 gap-8">
             <Card>
                <CardHeader>
                    <Users className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>Trusted Advisor</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Our clients value our ability to listen, lead, and execute. We design tailored solutions backed by strong communication, deep technical knowledge, and long-term partnership.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <ShieldCheck className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>The Volicron Value</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                   <p className="flex items-center text-muted-foreground"><ArrowRight className="h-4 w-4 mr-2 text-primary"/>Competitive market pricing</p>
                   <p className="flex items-center text-muted-foreground"><ArrowRight className="h-4 w-4 mr-2 text-primary"/>Enterprise-grade expertise</p>
                   <p className="flex items-center text-muted-foreground"><ArrowRight className="h-4 w-4 mr-2 text-primary"/>Scalable, secure solutions</p>
                </CardContent>
            </Card>
             <Card className="bg-primary/10 border-primary">
                <CardHeader>
                    <Cpu className="h-7 w-7 text-primary mb-2"/>
                    <CardTitle>VolicronAI</CardTitle>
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

    </div>
  );
}
