
"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Handshake, Zap, Target, BarChart } from 'lucide-react';
import { BackButton } from '@/components/back-button';

export default function BecomePartnerPage() {
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <BackButton />
      <div className="flex items-center gap-4">
        <Handshake className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Become a Volicron Partner</h1>
          <p className="text-muted-foreground mt-1">
            Join our exclusive network of technology agents and grow your business.
          </p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Partner with the Future of IT Sales</CardTitle>
            <CardDescription>
                Volicron is revolutionizing the way IT services are bought and sold. As a Volicron Partner, you're not just a vendor; you're a trusted technology advisor in a dynamic marketplace. We empower our partners with cutting-edge tools and access to a stream of high-intent clients, enabling you to focus on what you do best: delivering exceptional solutions.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <img src="https://picsum.photos/seed/partnership/800/400" alt="Business Partnership" className="rounded-lg w-full object-cover" data-ai-hint="business handshake" />
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">The Volicron Advantage for Agents</h2>
        <div className="grid md:grid-cols-3 gap-6">
            <Card>
                <CardHeader className="items-center">
                    <div className="bg-primary/10 p-3 rounded-full mb-2">
                        <Zap className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg text-center">AI-Powered Matchmaking</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground text-center">Our intelligent platform connects your services with clients whose needs perfectly match your expertise, reducing your sales cycle and increasing your win rate.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="items-center">
                     <div className="bg-primary/10 p-3 rounded-full mb-2">
                        <Target className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">Access Qualified Leads</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground text-center">Stop chasing cold leads. Gain direct access to a marketplace of buyers actively seeking the technology solutions you provide.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="items-center">
                    <div className="bg-primary/10 p-3 rounded-full mb-2">
                        <BarChart className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">Streamlined Workflow</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground text-center">From initial contact to contract generation, our platform simplifies the entire sales process, allowing you to manage your pipeline efficiently.</p>
                </CardContent>
            </Card>
        </div>
      </div>

      <Card className="text-center p-8">
          <CardHeader>
            <CardTitle>Ready to Elevate Your Business?</CardTitle>
            <CardDescription className="max-w-md mx-auto">
                Join a curated community of professionals and get the tools you need to succeed in the modern IT landscape.
            </CardDescription>
          </CardHeader>
          <CardContent>
                <Button asChild size="lg">
                    <Link href="/register">Sign Up Now</Link>
                </Button>
          </CardContent>
      </Card>
    </div>
  );
}
