

import { Sparkles } from 'lucide-react';
import { UnifiedConfigurator } from './components/unified-configurator';
import { promises as fs } from 'fs';
import path from 'path';

// Re-export type for client component
export type { ConfiguratorData } from './components/unified-configurator';

export default async function MatchPage() {
  // Load the configuration data on the server
  const filePath = path.join(process.cwd(), 'docs', 'service-configurators.json');
  const fileContent = await fs.readFile(filePath, 'utf8');
  const configuratorData = JSON.parse(fileContent);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Configuration Wizard</h1>
          <p className="text-muted-foreground mt-1">
            Select a service category to get a tailored recommendation from our AI assistant.
          </p>
        </div>
      </div>
      <UnifiedConfigurator configuratorData={configuratorData} />
    </div>
  );
}
