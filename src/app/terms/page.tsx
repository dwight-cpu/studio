'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BackButton } from '@/components/back-button';
import { Scale, FileText, AlertCircle, ShieldCheck, Zap, Handshake } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24">
      <BackButton />
      
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
            <Scale className="h-3 w-3" />
            Platform Framework
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-[1.1]">Terms of Service</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
            The governing standards for technology procurement and ecosystem interaction on Letnix.
        </p>
      </div>

      <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden rounded-[2rem]">
        <div className="bg-primary h-1.5 w-full" />
        <CardContent className="p-10 lg:p-16 space-y-12">
          
          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><FileText className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">1. Ecosystem Eligibility</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>Welcome to the Letnix Global Marketplace. By accessing this platform, you certify that you are an authorized representative of a professional organization. Use of the system for fraudulent procurement or non-commercial data mining is strictly prohibited.</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Zap className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">2. Pricing & Estimations</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 mb-6">
                    <p className="text-foreground font-bold flex items-center gap-2 mb-4 uppercase tracking-widest text-[10px]">
                        <AlertCircle className="h-4 w-4 text-primary" /> 
                        Critical Pricing Disclaimer
                    </p>
                    <p className="italic">All rates, fees, and budgetary estimations displayed on Letnix are for <strong>strategic planning purposes only</strong>. They do not constitute a formal, binding contract. Final pricing is subject to technical site surveys, verified requirements, and official contract issuance by the ecosystem provider.</p>
                </div>
                <p>Letnix acts as a matching engine. We assume no liability for discrepancies between platform-generated estimates and final contractual rates issued by independent providers.</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><Handshake className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">3. Dispatch & Fulfillment</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>When you initiate a service request, your procurement profile is cryptographically anchored to the Letnix Ledger. This notification is dispatched to the selected provider. The provider is solely responsible for service fulfillment, SLAs, and technical support as defined in the final master service agreement (MSA).</p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl"><ShieldCheck className="h-6 w-6 text-primary" /></div>
                <h2 className="text-2xl font-black uppercase italic tracking-tight">4. Intellectual Property</h2>
            </div>
            <div className="prose prose-sm prose-invert max-w-none text-muted-foreground font-medium leading-relaxed">
                <p>All platform logic, AI matching algorithms, and brand assets are the exclusive property of Letnix. User-provided technical specifications remain the property of the respective user, subject to the processing rights defined in our Privacy Policy.</p>
            </div>
          </section>
          
          <div className="pt-12 border-t border-white/5 opacity-40">
            <p className="text-[10px] font-black uppercase tracking-[0.3em]">Last Updated: Q1 2025 • Terms v3.1.2</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
