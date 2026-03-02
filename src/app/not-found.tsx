'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldAlert, ArrowRight, Home, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        <div className="bg-primary/10 p-8 rounded-full w-fit mx-auto ring-8 ring-primary/5">
          <ShieldAlert className="h-16 w-16 text-primary" strokeWidth={1.5} />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black font-headline uppercase italic tracking-tight">Route Not Found</h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto font-medium">
            The technical specification you are looking for has moved or is currently offline in our ecosystem.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Button asChild size="lg" className="h-14 px-8 font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20">
            <Link href="/commerce">
              Explore Marketplace <ShoppingCart className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 px-8 font-black uppercase tracking-widest text-xs border-2">
            <Link href="/">
              Return Home <Home className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="pt-12 border-t border-white/5 opacity-40">
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Letnix Global Infrastructure v2.0</p>
        </div>
      </motion.div>
    </div>
  );
}
