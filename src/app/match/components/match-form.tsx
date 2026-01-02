
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { findMatchingServices, MatchServiceOutput } from '../action';
import { Loader, Star, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';

const formSchema = z.object({
  projectNeeds: z.string().min(20, "Please provide more details about your project needs."),
  serviceCategory: z.string().min(1, "Service category is required."),
  keywords: z.string().min(1, "Please provide some keywords."),
  expertise: z.string().min(1, "Required expertise is needed."),
  userRatingsWeight: z.number().min(0).max(1),
  otherKeywords: z.string().optional(),
  otherExpertise: z.string().optional(),
}).refine(data => {
    if (data.keywords === 'other') {
        return !!data.otherKeywords && data.otherKeywords.length > 0;
    }
    return true;
}, {
    message: "Please specify your keywords.",
    path: ["otherKeywords"],
}).refine(data => {
    if (data.expertise === 'other') {
        return !!data.otherExpertise && data.otherExpertise.length > 0;
    }
    return true;
}, {
    message: "Please specify your expertise.",
    path: ["otherExpertise"],
});

type FormValues = z.infer<typeof formSchema>;

const categoryOptions = {
    "Connectivity": {
        keywords: ["DIA", "Broadband", "5G", "Fiber", "P2P"],
        expertise: ["Network Design", "Circuit Provisioning", "Redundancy Planning", "Last-Mile Connectivity", "Network Monitoring"]
    },
    "Security Services": {
        keywords: ["MDR", "XDR", "SOC", "Pen Testing", "Compliance"],
        expertise: ["Threat Hunting", "Incident Response", "Vulnerability Management", "NIST", "CMMC"]
    },
    "Unified Communications": {
        keywords: ["VoIP", "UCaaS", "CCaaS", "MS Teams", "Webex"],
        expertise: ["Voice Migration", "Contact Center Setup", "Collaboration Tools", "SIP Trunking", "API Integration"]
    },
    "POTS Replacement": {
        keywords: ["POTS", "Copper Lines", "Analog", "VoIP Gateway", "Legacy"],
        expertise: ["POTS Transformation", "Analog to IP", "Hardware Installation", "Line Porting", "Service Transition"]
    },
    "Cloud Solutions": {
        keywords: ["IaaS", "PaaS", "AWS", "Azure", "GCP"],
        expertise: ["Cloud Migration", "Serverless Architecture", "VPC Configuration", "Multi-cloud Strategy", "Cost Optimization"]
    },
    "Data Analytics": {
        keywords: ["BI", "Big Data", "Machine Learning", "Tableau", "PowerBI"],
        expertise: ["Data Warehousing", "ETL Pipelines", "Predictive Modeling", "Dashboard Design", "Statistical Analysis"]
    },
    "IT Support": {
        keywords: ["Helpdesk", "24/7 Support", "Remote Support", "On-site", "SLA"],
        expertise: ["Desktop Support", "Network Troubleshooting", "Hardware Repair", "Software Installation", "User Onboarding"]
    },
    "Mobile Development": {
        keywords: ["iOS", "Android", "React Native", "Swift", "Kotlin"],
        expertise: ["Native App Development", "Cross-Platform", "UI/UX Design", "API Integration", "App Store Submission"]
    }
};

export function MatchForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<MatchServiceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectNeeds: "",
      serviceCategory: undefined,
      keywords: undefined,
      expertise: undefined,
      userRatingsWeight: 0.5,
      otherKeywords: "",
      otherExpertise: "",
    },
  });
  
  const selectedCategory = form.watch("serviceCategory");
  const selectedKeyword = form.watch("keywords");
  const selectedExpertise = form.watch("expertise");

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    setError(null);
    setResults(null);
    
    const submissionData = {
        ...values,
        keywords: values.keywords === 'other' ? values.otherKeywords! : values.keywords,
        expertise: values.expertise === 'other' ? values.otherExpertise! : values.expertise,
    };
    
    const response = await findMatchingServices(submissionData);
    
    if (response.success && response.data) {
      setResults(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    
    setIsSubmitting(false);
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Needs</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your project in detail..." rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="serviceCategory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Category</FormLabel>
                     <Select onValueChange={(value) => {
                         field.onChange(value);
                         form.resetField("keywords");
                         form.resetField("expertise");
                     }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.keys(categoryOptions).map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {selectedCategory && (
                  <>
                    <FormField
                        control={form.control}
                        name="keywords"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Keywords</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a keyword" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categoryOptions[selectedCategory as keyof typeof categoryOptions]?.keywords.map(keyword => (
                                        <SelectItem key={keyword} value={keyword}>{keyword}</SelectItem>
                                    ))}
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    {selectedKeyword === 'other' && (
                        <FormField
                            control={form.control}
                            name="otherKeywords"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Other Keywords</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Please specify your keywords" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    )}
                    <FormField
                        control={form.control}
                        name="expertise"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Required Expertise</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select required expertise" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categoryOptions[selectedCategory as keyof typeof categoryOptions]?.expertise.map(expertise => (
                                        <SelectItem key={expertise} value={expertise}>{expertise}</SelectItem>
                                    ))}
                                     <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    {selectedExpertise === 'other' && (
                        <FormField
                            control={form.control}
                            name="otherExpertise"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Other Expertise</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Please specify required expertise" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    )}
                  </>
              )}
              <FormField
                control={form.control}
                name="userRatingsWeight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Ratings Weight: {Math.round(field.value * 100)}%</FormLabel>
                    <FormControl>
                       <Slider
                        defaultValue={[field.value]}
                        min={0}
                        max={1}
                        step={0.1}
                        onValueChange={(value) => field.onChange(value[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                Find Providers
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Matching Providers</h2>
        {isSubmitting && (
            <div className="flex justify-center items-center h-64">
                <Loader className="h-8 w-8 animate-spin text-primary"/>
            </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {results && results.matchedProviders.length > 0 && (
          <div className="space-y-4">
            {results.matchedProviders.map(provider => {
              const commerceUrl = new URLSearchParams({
                addItem: 'true',
                id: provider.providerId,
                name: selectedCategory || "AI Recommended Service",
                provider: provider.providerName,
                price: '100', // Default price as AI doesn't provide it
                quantity: '1',
              });
              return (
              <Card key={provider.providerId}>
                <CardContent className="p-4 flex items-center gap-4">
                    <Image 
                        src={`https://picsum.photos/seed/${provider.providerId}/80/80`} 
                        alt={provider.providerName}
                        width={80}
                        height={80}
                        className="rounded-md"
                        data-ai-hint="company logo"
                    />
                  <div className='flex-1'>
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{provider.providerName}</h3>
                        <Link href={provider.providerUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            <LinkIcon className="h-4 w-4" />
                        </Link>
                    </div>
                    <p className="text-sm text-muted-foreground">Match Score: {(provider.matchScore * 100).toFixed(0)}%</p>
                     <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="font-bold text-sm">{provider.userRating.toFixed(1)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Button asChild variant="secondary" size="sm">
                      <Link href={`/commerce?${commerceUrl.toString()}`}>Select Solution</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )})}
          </div>
        )}
        {results && results.matchedProviders.length === 0 && !isSubmitting && (
            <p className="text-muted-foreground">No providers found matching your criteria.</p>
        )}
        {!results && !isSubmitting && !error && (
            <p className="text-muted-foreground">Results will be displayed here.</p>
        )}
      </div>
    </div>
  );
}

    
