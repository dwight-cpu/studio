'use client';

import { use, useState, useEffect } from 'react';
import { Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { ServiceConfiguratorWizard } from '@/components/service-configurator-wizard';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BackButton } from '@/components/back-button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { configuratorData } from '@/lib/service-configurators';
import { categoryDetails } from '@/lib/category-data';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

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

/**
 * Automatically generates a high-fidelity configuration wizard if a static entry is missing.
 * This ensures the system stays in sync with dynamic marketplace additions.
 */
function getAutomaticConfig(categoryName: string) {
    const meta = categoryDetails[categoryName];
    const expertise = meta?.expertise || ["Standard Discovery", "Implementation", "Scaling"];
    const keywords = meta?.keywords || ["Enterprise Solution", "Vetted Partner"];

    return {
        title: `${categoryName} Discovery Wizard`,
        description: `Map your specific requirements for ${categoryName} infrastructure to our verified provider capabilities.`,
        steps: [
            {
                id: "geospatial",
                title: "1. Geospatial Anchor",
                questions: [
                    { 
                        name: "addressStreet", 
                        label: "Physical Street Address?", 
                        type: "text"
                    },
                    { 
                        name: "addressCity", 
                        label: "City?", 
                        type: "text"
                    },
                    { 
                        name: "addressState", 
                        label: "State?", 
                        type: "text"
                    },
                    { 
                        name: "addressZip", 
                        label: "Zip Code?", 
                        type: "text"
                    },
                    { 
                        name: "businessPriority", 
                        label: "What is the highest priority for this deployment?", 
                        type: "radio-group", 
                        options: ["Cost Optimization", "High Performance", "Security & Compliance", "Global Scale"],
                        defaultValue: "Security & Compliance"
                    }
                ]
            },
            {
                id: "strategic",
                title: "2. Strategic Alignment",
                questions: [
                    { 
                        name: "primaryExpertise", 
                        label: `What is your primary ${categoryName} focus?`, 
                        type: "select", 
                        options: expertise, 
                        defaultValue: expertise[0] 
                    }
                ]
            },
            {
                id: "technical",
                title: "3. Technical Requirements",
                questions: [
                    { 
                        name: "mustHaveKeywords", 
                        label: "Which specific capabilities are required?", 
                        type: "checkbox-group", 
                        options: keywords 
                    }
                ]
            },
            {
                id: "logistics",
                title: "4. Project Scope",
                questions: [
                    { 
                        name: "userScale", 
                        label: "Estimated number of users or sites to protect?", 
                        type: "slider", 
                        min: 10, 
                        max: 5000, 
                        step: 50, 
                        defaultValue: 250 
                    },
                    { 
                        name: "timeline", 
                        label: "Desired deployment window?", 
                        type: "select", 
                        options: ["Immediate (ASAP)", "1-3 Months", "Next Quarter", "Planning Stage"], 
                        defaultValue: "1-3 Months" 
                    }
                ]
            }
        ]
    };
}

export default function ConfigureServicePage({ params }: { params: Promise<{ service: string }> }) {
  const resolvedParams = use(params);
  const serviceNameSlug = resolvedParams.service;
  const firestore = useFirestore();

  // Fetch dynamic categories to reconcile against the requested slug
  const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
  const { data: dynamicTaxonomy, isLoading } = useCollection<{ name: string }>(dynamicTaxonomyQuery);

  const [resolvedConfig, setResolvedResolvedConfig] = useState<any>(null);
  const [resolvedCategoryName, setResolvedCategoryName] = useState<string>("");

  useEffect(() => {
    // 1. Check static configuratorData first
    const staticKey = Object.keys(configuratorData).find(key => slugify(key) === serviceNameSlug);
    
    if (staticKey) {
        setResolvedResolvedConfig((configuratorData as ConfiguratorData)[staticKey]);
        setResolvedCategoryName(staticKey);
        return;
    }

    // 2. Check categoryDetails for a standard metadata match
    const metadataKey = Object.keys(categoryDetails).find(key => slugify(key) === serviceNameSlug);
    if (metadataKey) {
        setResolvedResolvedConfig(getAutomaticConfig(metadataKey));
        setResolvedCategoryName(metadataKey);
        return;
    }

    // 3. Check dynamic taxonomy for custom domains
    if (dynamicTaxonomy) {
        const dynamicMatch = dynamicTaxonomy.find(cat => slugify(cat.name) === serviceNameSlug);
        if (dynamicMatch) {
            setResolvedResolvedConfig(getAutomaticConfig(dynamicMatch.name));
            setResolvedCategoryName(dynamicMatch.name);
        }
    }
  }, [serviceNameSlug, dynamicTaxonomy]);

  if (isLoading && !resolvedConfig) {
      return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto pb-24">
      <BackButton />
      <div className="flex items-center gap-4">
        <Sparkles className="h-10 w-10 text-primary" />
        <div>
          <h1 className="text-3xl font-black font-headline uppercase italic tracking-tight">Ecosystem Configuration</h1>
          <p className="text-muted-foreground mt-1 font-semibold text-[10px] uppercase tracking-[0.2em]">
            {resolvedCategoryName ? `Refining requirements for ${resolvedCategoryName}.` : "Initialize a technical discovery session."}
          </p>
        </div>
      </div>
      
      {resolvedConfig ? (
        <div className="space-y-8">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md rounded-[2rem] overflow-hidden group">
                <CardHeader className="bg-primary/10 p-8 border-b border-white/5">
                    <CardTitle className="text-2xl font-black uppercase italic tracking-tight">{resolvedConfig.title}</CardTitle>
                    <CardDescription className="text-xs font-bold uppercase tracking-widest text-primary/60 mt-1">{resolvedConfig.description}</CardDescription>
                </CardHeader>
            </Card>
            <ServiceConfiguratorWizard config={resolvedConfig} serviceCategory={resolvedCategoryName} />
        </div>
      ) : (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 shadow-2xl rounded-[2rem]">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="font-black uppercase tracking-tight">Registry Conflict</AlertTitle>
            <AlertDescription className="font-medium">
                The technical domain &quot;{serviceNameSlug}&quot; is currently offline or not yet synchronized with our discovery engine.
            </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
