
import { MatchForm } from "./components/match-form";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { BackButton } from "@/components/back-button";

export default function MatchPage() {
  return (
    <div className="flex flex-col gap-8">
      <BackButton />
      <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-lg border">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <Sparkles className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">AI-Powered Service Matching</h1>
                    <p className="text-muted-foreground mt-1">
                        Describe your project, and our AI will find the best providers for you.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            <Image 
                src="https://picsum.photos/seed/ai-match/800/600" 
                alt="AI Matching" 
                fill 
                className="object-cover" 
                data-ai-hint="abstract network"
            />
        </div>
      </div>
      <MatchForm />
    </div>
  );
}
