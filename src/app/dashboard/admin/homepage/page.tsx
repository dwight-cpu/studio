'use client';
import { HomepageEditor } from "@/components/admin/homepage-editor";
import { LayoutTemplate, Sparkles } from "lucide-react";
import { BackButton } from "@/components/back-button";

export default function AdminHomepageManagementPage() {
    return (
        <div className="space-y-8 pb-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
                        <LayoutTemplate className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none mb-1">Global Experience</h1>
                        <p className="text-muted-foreground text-sm font-semibold tracking-wide">Moderate public assets, social proof, and domain highlights.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="hidden lg:flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-xl border border-white/5">
                        <Sparkles className="h-3.5 w-3.5 text-primary opacity-50" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Global Identity Engine v2.0</span>
                    </div>
                </div>
            </div>

            <HomepageEditor />
        </div>
    );
}
