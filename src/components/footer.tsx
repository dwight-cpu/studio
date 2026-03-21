
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, ShieldCheck, Database, Lock, Globe } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { cn } from '@/lib/utils';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { HomepageContent } from '@/lib/types';
import { categoryIconMap } from '@/lib/category-icons';

/**
 * Dynamic Enterprise Footer Component.
 * Content is managed via the Admin Dashboard.
 */
export function Footer() {
  const { language } = useLanguage();
  const t = translations[language];
  const firestore = useFirestore();

  // Dynamic Content Fetch
  const footerDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'footer') : null, [firestore]);
  const { data: footerContent } = useDoc<HomepageContent>(footerDoc);

  const description = footerContent?.description || `${t.hero.subheadline} Delivering verified technical excellence through AI-driven procurement and secure ecosystem matchmaking.`;
  const tagline = footerContent?.tagline || "Global Infrastructure";
  const copyright = footerContent?.copyright || `© ${new Date().getFullYear()} Letnix Global Marketplace. All rights reserved.`;
  const logoType = footerContent?.logoType || 'letter';
  const logoLetter = footerContent?.logoLetter || 'L';
  const logoImage = footerContent?.imageUrl;

  const socialLinks = footerContent?.socialLinks || [
    { icon: 'Linkedin', href: "#", label: "LinkedIn" },
    { icon: 'Twitter', href: "#", label: "Twitter" },
    { icon: 'Facebook', href: "#", label: "Facebook" },
    { icon: 'Youtube', href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-card border-t border-border mt-auto relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Block */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
                <Link href="/" className="group flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner group-hover:scale-105 transition-transform overflow-hidden relative">
                        {logoType === 'image' && logoImage ? (
                            <Image src={logoImage} alt="Footer Logo" fill className="object-cover" unoptimized />
                        ) : (
                            <span className="text-primary font-black text-2xl italic uppercase">{logoLetter}</span>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-black uppercase italic tracking-tighter text-foreground">letnix</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 leading-none">{tagline}</span>
                    </div>
                </Link>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium max-w-sm">
                    {description}
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, idx) => {
                // Ensure we use the correct key from the icon map
                const Icon = categoryIconMap[social.icon] || Globe;
                return (
                    <Link 
                        key={`${social.label}-${idx}`} 
                        href={social.href} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 w-10 rounded-xl bg-muted/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
                        aria-label={social.label}
                    >
                    <Icon className="h-5 w-5" />
                    </Link>
                )
              })}
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground border-b border-border pb-3">{t.nav.marketplace}</h3>
                <ul className="space-y-4">
                    <li><Link href="/commerce" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.marketplace}</Link></li>
                    <li><Link href="/match" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.match}</Link></li>
                    <li><Link href="/demos" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.demos}</Link></li>
                    <li><Link href="/register" className="text-xs font-black uppercase tracking-widest text-primary hover:underline underline-offset-4">Join Marketplace</Link></li>
                </ul>
            </div>

            <div className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground border-b border-border pb-3">Corporate</h3>
                <ul className="space-y-4">
                    <li><Link href="/about" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.story}</Link></li>
                    <li><Link href="/careers" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.careers}</Link></li>
                    <li><Link href="/investors" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.investors}</Link></li>
                    <li><Link href="/newsroom" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.newsroom}</Link></li>
                    <li><Link href="/trust-center" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.trustCenter}</Link></li>
                </ul>
            </div>

            <div className="space-y-6 col-span-2 sm:col-span-1">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground border-b border-border pb-3">Security & Legal</h3>
                <ul className="space-y-4">
                    <li><Link href="/terms" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.terms}</Link></li>
                    <li><Link href="/privacy" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.nav.privacy}</Link></li>
                    <li><Link href="/contact" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">{t.contact.title}</Link></li>
                    <li className="pt-2">
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-2">
                            <p className="text-[9px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                <ShieldCheck className="h-3 w-3" /> SOC 2 Type II
                            </p>
                            <p className="text-[9px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                <Lock className="h-3 w-3" /> 256-Bit Encrypted
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 flex items-center gap-3">
                <Database className="h-3 w-3" /> Letnix Ledger v2.5.4
            </p>
            <p className="text-[9px] font-bold text-muted-foreground/30 uppercase tracking-widest">
                {copyright}
            </p>
          </div>
          
          <div className="flex items-center gap-8">
             <Link href="/terms" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 hover:text-primary transition-colors">Compliance</Link>
             <div className="h-1 w-1 rounded-full bg-muted-foreground/20" />
             <Link href="/privacy" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 hover:text-primary transition-colors">Governance</Link>
             <div className="h-1 w-1 rounded-full bg-muted-foreground/20" />
             <Link href="/contact" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
