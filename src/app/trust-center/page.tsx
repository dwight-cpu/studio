'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { ShieldCheck, Lock, Eye, CheckCircle2, FileText, Globe, ArrowRight, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function TrustCenterPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      <BackButton />
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
            <ShieldCheck className="h-3 w-3" />
            Security & Compliance
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-[1.1]">Trust Center</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            At Letnix, trust is our primary infrastructure. Explore our commitments to global security, data integrity, and enterprise compliance.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
            { icon: ShieldCheck, title: "Global Compliance", desc: "Certified for SOC 2 Type II, ISO 27001, and HIPAA across all ecosystem services." },
            { icon: Lock, title: "Data Sovereignty", desc: "Enterprise-grade encryption and regional data residency to meet global standards." },
            { icon: Eye, title: "Zero Trust Architecture", desc: "Identity-first security protocols governing every interaction in our marketplace." }
        ].map((item) => (
            <Card key={item.title} className="bg-card/50 border-white/5 shadow-xl p-8 text-center space-y-6">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                    <item.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold uppercase italic">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
            </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-12">
            <section className="space-y-6">
                <h2 className="text-2xl font-black uppercase italic tracking-tight">Enterprise Compliance Frameworks</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {[
                        { title: "SOC 2 Type II", status: "Verified", date: "Q3 2024" },
                        { title: "ISO 27001", status: "Verified", date: "2024 Audit" },
                        { title: "GDPR / CCPA", status: "Compliant", date: "Ongoing" },
                        { title: "HIPAA / HITECH", status: "Compliant", date: "Vetted" }
                    ].map(cert => (
                        <div key={cert.title} className="p-6 rounded-2xl bg-muted/20 border border-white/5 flex items-center justify-between group hover:border-primary/30 transition-colors">
                            <div>
                                <p className="font-bold text-sm uppercase">{cert.title}</p>
                                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">Audit Cycle: {cert.date}</p>
                            </div>
                            <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-none font-black text-[9px] uppercase h-5">{cert.status}</Badge>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-black uppercase italic tracking-tight">Security & Privacy Governance</h2>
                <div className="bg-muted/20 rounded-3xl border border-white/5 p-8 space-y-8">
                    <p className="text-muted-foreground leading-relaxed font-medium">
                        Our security program is designed to meet the rigorous demands of global enterprise procurement. We utilize a defense-in-depth approach to protect your technical requirements and financial data.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            "256-bit AES Encryption at Rest",
                            "Identity-based Access Controls (RBAC)",
                            "Continuous Vulnerability Monitoring",
                            "Third-party Penetration Testing",
                            "Incident Response Readiness",
                            "Supply Chain Risk Management"
                        ].map(feature => (
                            <div key={feature} className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                                <span className="text-sm font-bold uppercase tracking-tight text-muted-foreground">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldAlert className="h-24 w-24" /></div>
                <CardHeader>
                    <CardTitle className="text-xl font-bold uppercase italic">Report a Concern</CardTitle>
                    <CardDescription className="text-primary-foreground/80">Submit a security vulnerability or privacy concern.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="secondary" className="w-full font-black uppercase tracking-widest text-[10px] h-12 shadow-lg">
                        Access Incident Portal <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>
                </CardContent>
            </Card>

            <Card className="bg-card/50 border-white/5">
                <CardHeader>
                    <CardTitle className="text-xs font-black uppercase tracking-[0.2em]">Compliance Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[
                        { label: "Standard DPA", size: "0.8 MB" },
                        { label: "Security Whitepaper", size: "4.2 MB" },
                        { label: "Vendor Vetting Guide", size: "1.5 MB" }
                    ].map(doc => (
                        <div key={doc.label} className="flex items-center justify-between p-3 rounded-xl bg-background border border-white/5 hover:border-primary/20 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                                <div>
                                    <p className="text-[10px] font-black uppercase leading-none">{doc.label}</p>
                                    <p className="text-[8px] font-bold text-muted-foreground/60 mt-1 uppercase">{doc.size}</p>
                                </div>
                            </div>
                            <ArrowRight className="h-3 w-3 text-muted-foreground/20 group-hover:text-primary transition-colors" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        </aside>
      </div>
    </div>
  );
}

function Badge({ children, variant, className }: any) {
    return <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", className)}>{children}</div>
}
