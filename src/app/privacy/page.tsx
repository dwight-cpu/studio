'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';
import { ShieldCheck, Eye, Lock, Globe, Database, UserCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24">
      <BackButton />
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
            <ShieldCheck className="h-3 w-3" />
            Data Governance
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-[1.1]">Privacy Policy</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            How Letnix governs your professional identity and technical requirements within our global ecosystem.
        </p>
      </div>

      <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden rounded-[2rem]">
        <div className="bg-primary h-1.5 w-full" />
        <CardContent className="p-10 lg:p-16 space-y-12">
          
          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Database className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">1. Data Ingestion & Scope</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>We collect information you provide directly to us during the procurement lifecycle. This includes corporate identity data, technical specifications, and project-specific requirements. By utilizing the Letnix matching engine, you authorize the ingestion of this data into our secure processing environment.</p>
                <ul className="grid sm:grid-cols-2 gap-4 list-none p-0 mt-6">
                    {[
                        "Corporate Identifiers (Name, Email, Domain)",
                        "Technical Requirement Specifications",
                        "Communication Logs within Marketplace",
                        "Transaction & Ledger Metadata"
                    ].map(item => (
                        <li key={item} className="flex items-center gap-3 bg-muted/20 p-3 rounded-lg border border-white/5">
                            <UserCheck className="h-4 w-4 text-primary" />
                            <span className="text-[11px] font-bold uppercase">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Eye className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">2. Intelligence Processing</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>Letnix utilizes advanced AI models to facilitate provider matching. Your technical requirements are processed to identify optimal ecosystem alignment. <strong>We do not sell your proprietary specifications to third parties.</strong> Data shared with providers is strictly limited to the information necessary to initialize a formal service request.</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Lock className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">3. Security Standards</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>Our platform maintains <strong>SOC 2 Type II</strong> readiness and utilizes 256-bit AES encryption for all data at rest. Access to your procurement profile is governed by strict identity-based access controls (RBAC).</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Globe className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">4. Global Compliance</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>Letnix adheres to regional data sovereignty laws, including GDPR and CCPA. Users within the European Economic Area (EEA) have specific rights regarding data portability and the &quot;right to be forgotten&quot; within our ecosystem ledger.</p>
            </div>
          </section>
          
          <div className="pt-12 border-t border-white/5 opacity-40">
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Last Updated: Q1 2025 • Policy v2.4</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
