import { Sparkles } from 'lucide-react';
import { MatchForm } from './components/match-form';

export default function MatchPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Find Technology Providers</h1>
          <p className="text-muted-foreground mt-1">
            Let our AI assistant find the perfect service provider for your project.
          </p>
        </div>
      </div>
      <MatchForm />
    </div>
  );
}
