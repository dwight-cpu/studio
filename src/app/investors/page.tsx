'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { TrendingUp, ShieldCheck, FileText, Download, PieChart, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InvestorRelationsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      <BackButton />
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
            <PieChart className="h-3 w-3" />
            Corporate Transparency
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic">Investor Relations</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Governing the intelligence that connects the global IT ecosystem.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
            { label: "Market Cap", value: "$4.2B", trend: "+12%" },
            { label: "Annual Revenue", value: "$125M+", trend: "+24%" },
            { label: "Active Clients", value: "500+", trend: "+8%" }
        ].map((stat) => (
            <Card key={stat.label} className="bg-card/50 border-white/5 shadow-xl text-center p-8">
                <CardContent className="p-0 space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{stat.label}</p>
                    <div className="text-4xl font-black tracking-tighter">{stat.value}</div>
                    <p className="text-xs font-bold text-chart-2">{stat.trend} YoY Velocity</p>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
            <section className="space-y-6">
                <h2 className="text-2xl font-black uppercase italic tracking-tight flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Financial Performance
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    <Card className="bg-card/30 border-white/5">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold uppercase">2024 Q3 Earnings Report</CardTitle>
                            <CardDescription>Published Oct 15, 2024</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button variant="outline" size="sm" className="w-full font-black text-[10px] uppercase tracking-widest border-primary/20">
                                <Download className="mr-2 h-3.5 w-3.5" /> Download PDF
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card className="bg-card/30 border-white/5">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold uppercase">Annual Shareholder Deck</CardTitle>
                            <CardDescription>Fiscal Year 2023</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button variant="outline" size="sm" className="w-full font-black text-[10px] uppercase tracking-widest border-primary/20">
                                <Download className="mr-2 h-3.5 w-3.5" /> Download Deck
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black uppercase italic tracking-tight flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    Corporate Governance
                </h2>
                <div className="bg-muted/20 rounded-3xl border border-white/5 p-8 space-y-6">
                    <p className="text-muted-foreground leading-relaxed font-medium">
                        Letnix is committed to maintaining the highest standards of corporate governance. We believe that robust governance structures and ethical business practices are essential for long-term value creation.
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-4">
                        {["Board of Directors", "Ethics & Compliance", "Environmental Policy", "Audit Committee"].map(item => (
                            <li key={item} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary/80">
                                <FileText className="h-4 w-4" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>

        <div className="lg:col-span-4 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-xl font-bold uppercase italic">Investor Contacts</CardTitle>
                    <CardDescription className="text-primary-foreground/80">For inquiries regarding shareholder relations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-4 bg-white/10 rounded-xl">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">General Counsel</p>
                        <p className="font-bold">legal@letnix.com</p>
                    </div>
                    <div className="p-4 bg-white/10 rounded-xl">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Financial Press</p>
                        <p className="font-bold">press@letnix.com</p>
                    </div>
                </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-white/5">
                <CardHeader>
                    <CardTitle className="text-xs font-black uppercase tracking-widest">Shareholder Portal</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed mb-6">Access secure voting, document archives, and direct shareholder communication tools.</p>
                    <Button variant="outline" className="w-full font-black uppercase tracking-widest text-[10px]">
                        Access Portal <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
