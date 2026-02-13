
import { Sparkles, AlertCircle } from 'lucide-react';
import { ServiceConfiguratorWizard } from '@/components/service-configurator-wizard';
import { promises as fs } from 'fs';
import path from 'path';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BackButton } from '@/components/back-button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type ConfiguratorData = {
    [key: string]: {
        title: string;
        description: string;
        steps: any[];
    };
}

// Function to convert slug to title case for matching keys in JSON
function slugToTitleCase(slug: string): string {
  return slug
    .replace(/\(and\)/g, '&')
    .replace(/\(iaas-paas\)/g, '(IaaS & PaaS)')
    .replace(/\(xdr\)/g, '(XDR)')
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}


export default async function ConfigureServicePage({ params }: { params: { service: string } }) {
  const filePath = path.join(process.cwd(), 'docs', 'service-configurators.json');
  const fileContent = await fs.readFile(filePath, 'utf8');
  const configuratorData = JSON.parse(fileContent) as ConfiguratorData;

  const serviceName = params.service;

  // Find the correct key in the JSON file by matching title case version of slug
  const formattedServiceName = slugToTitleCase(serviceName);
  
  // Find the key that matches, case-insensitively, for robustness
  const configKey = Object.keys(configuratorData).find(
    key => key.toLowerCase() === formattedServiceName.toLowerCase()
  );

  const config = configKey ? configuratorData[configKey] : null;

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
                A configurator for the service &quot;{formattedServiceName}&quot; could not be found.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
