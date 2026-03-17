'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { Award, Briefcase, TrendingUp, ArrowRight, Star, Globe, ShieldCheck, Cpu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const caseStudies = [
    {
        company: "Global Logistics Group",
        title: "Modernizing 150+ Remote Sites with Managed SD-WAN",
        stats: "40% Cost Reduction",
        category: "Connectivity",
        icon: Globe,
        color: "text-chart-1",
        bg: "bg-chart-1/10"
    },
    {
        company: "FinTech Innovations",
        title: "Achieving SOC 2 Compliance in Record Time",
        stats: "3 Months to Audit",
        category: "Compliance",
        icon: ShieldCheck,
        color: "text-chart-2",
        bg: "bg-chart-2/10"
    },
    {
        company: "Aether Systems",
        title: "Auto-scaling Cloud Infrastructure for Peak Load",
        stats: "99.99% Uptime",
        category: "Cloud",
        icon: Cpu,
        color: "text-chart-3",
        bg: "bg-chart-3/10"
    }
];

export default function SuccessStoriesPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-24 px-4 sm:px-0">
      <BackButton />
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-black uppercase tracking-widest">
            <Award className="h-3 w-3" />
            Global ROI Feed
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-[1.1]">Success Stories</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            Discover how enterprise leaders are leveraging Letnix to accelerate their digital transformation.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {caseStudies.map((cs) => (
            <Card key={cs.company} className="flex flex-col h-full bg-card/50 border-white/5 shadow-xl hover:shadow-2xl transition-all group overflow-hidden rounded-[2rem]">
                <div className="relative h-48 bg-muted">
                    <Image 
                        src={`https://picsum.photos/seed/${cs.company}/600/400`} 
                        alt={cs.title} 
                        fill 
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                        data-ai-hint="business office"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                        <div className={cn("p-2 rounded-lg bg-background shadow-xl", cs.color)}>
                            <cs.icon className="h-5 w-5" />
                        </div>
                    </div>
                </div>
                <CardHeader className="space-y-2 p-6">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">{cs.company}</span>
                        <Badge variant="outline" className="text-[10px] h-5 font-black uppercase px-2">{cs.category}</Badge>
                    </div>
                    <CardTitle className="text-lg font-bold leading-tight group-hover:text-primary transition-colors uppercase italic">{cs.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-6">
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-inner">
                        <span className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Key Impact</span>
                        <span className="text-2xl font-black text-primary italic">{cs.stats}</span>
                    </div>
                </CardContent>
                <CardFooter className="p-6">
                    <Button variant="outline" className="w-full font-black uppercase tracking-widest text-[11px] h-12 border-white/10 group-hover:border-primary/30 rounded-xl">
                        View Case Study <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        ))}
      </div>

      <section className="bg-muted/20 p-8 md:p-16 rounded-[3rem] border border-white/5 text-center space-y-8 shadow-inner">
        <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-black uppercase italic tracking-tight">Ready to build your story?</h2>
            <p className="text-muted-foreground font-black text-[11px] uppercase tracking-widest">Join 500+ enterprises optimizing their technology lifecycle with Letnix.</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="h-14 px-10 font-black uppercase tracking-widest text-[11px] shadow-xl shadow-primary/20 rounded-xl">
                <Link href="/match">Launch Smart Match</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-10 font-black uppercase tracking-widest text-[11px] border-2 bg-white rounded-xl shadow-sm">
                <Link href="/contact">Consult with an Expert</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
