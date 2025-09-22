import { MatchForm } from "./components/match-form";
import { Sparkles } from "lucide-react";

export default function MatchPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI-Powered Service Matching</h1>
          <p className="text-muted-foreground mt-1">
            Describe your project, and our AI will find the best providers for you.
          </p>
        </div>
      </div>
      <MatchForm />
    </div>
  );
}
