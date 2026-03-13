import { Sparkles, AlertCircle } from 'lucide-react';
import { ServiceConfiguratorWizard } from '@/components/service-configurator-wizard';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BackButton } from '@/components/back-button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { configuratorData } from '@/lib/service-configurators';

type ConfiguratorData = {
    [key: string]: {
        title: string;
        description: string;
        steps: any[];
    };
}

const slugify = (str: string) => {
    return str
        .toLowerCase()
        .replace(/\s+/g, '-') // Replace spaces with -
        .replace(/\(|\)/g, '')   // Remove parentheses
        .replace(/&/g, 'and'); // Replace & with 'and'
};


export default async function ConfigureServicePage({ params }: { params: Promise<{ service: string }> }) {
  const resolvedParams = await params;
  const serviceNameSlug = resolvedParams.service;

  // Find the correct key in the JSON file by matching the slug
  const configKey = Object.keys(configuratorData).find(
    key => slugify(key) === serviceNameSlug
  );

  const config = configKey ? (configuratorData as ConfiguratorData)[configKey] : null;

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <BackButton />
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configure Your Solution</h1>
          <p className="text-muted-foreground mt-1">
            Answer a few questions to get a tailored recommendation for your needs.
          </p>
        </div>
      </div>
      
      {config ? (
        <Card className="bg-card/50">
            <CardHeader>
                <CardTitle>{config.title}</CardTitle>
                <CardDescription>{config.description}</CardDescription>
            </CardHeader>
        </Card>
      ) : null}

      {config && configKey ? (
        <ServiceConfiguratorWizard config={config} serviceCategory={configKey} />
      ) : (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Not Found</AlertTitle>
            <AlertDescription>
                A configurator for the service &quot;{serviceNameSlug}&quot; could not be found.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
