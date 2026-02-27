'use client';

import { useState, useTransition, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Loader2, Sparkles, AlertCircle, Star, MessageSquare, Briefcase, Award, KeyRound, ArrowRight, ArrowLeft, CheckCircle2, DollarSign, Clock, Users } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { findMatchingProviders, RecommendedService } from './action';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { CartControls } from '@/components/cart-controls';
import type { CartItem, Service } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { ComparisonToolbar } from '@/components/comparison-toolbar';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";

const formSchema = z.object({
  serviceCategory: z.string().min(1, "Please select a service category."),
  expertise: z.string().min(1, "Please select a required expertise."),
  keywords: z.string().min(1, "Please select a primary keyword."),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  companySize: z.string().optional(),
  projectDescription: z.string().optional(),
});

type MatchFormValues = z.infer<typeof formSchema>;

/**
 * Standardized Brand Identity Mapping for the Letnix Platform.
 */
const brandColorMap: Record<string, string> = {
    'verizon': 'linear-gradient(135deg, #FF0000, #CD0000)',
    't-mobile': 'linear-gradient(135deg, #E20074, #B1005C)',
    'cisco': 'linear-gradient(135deg, #00BCEB, #0096C1)',
    'microsoft': 'linear-gradient(135deg, #00A4EF, #0078D7)',
    'amazon': 'linear-gradient(135deg, #FF9900, #E47911)',
    'aws': 'linear-gradient(135deg, #FF9900, #E47911)',
    'google': 'linear-gradient(135deg, #4285F4, #34A853)',
    'crowdstrike': 'linear-gradient(135deg, #FF0000, #000000)',
    'palo alto': 'linear-gradient(135deg, #00ADEF, #008BCE)',
    'equinix': 'linear-gradient(135deg, #E31B23, #0054A6)',
    'at&t': 'linear-gradient(135deg, #00A8E0, #007EB3)',
    'comcast': 'linear-gradient(135deg, #E30613, #00529B)',
    'ringcentral': 'linear-gradient(135deg, #0073AE, #FF8B01)',
    'zscaler': 'linear-gradient(135deg, #0072C6, #005A9E)',
    'fortinet': 'linear-gradient(135deg, #ED1C24, #C1121C)',
    'checkpoint': 'linear-gradient(135deg, #CC0000, #990000)',
    'deloitte': 'linear-gradient(135deg, #86BC25, #628D19)',
    'pwc': 'linear-gradient(135deg, #D04A02, #EB8C00)',
    'ey': 'linear-gradient(135deg, #FFE600, #FFDB00)',
    'kpmg': 'linear-gradient(135deg, #00338D, #005EB8)',
    'nice': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'genesys': 'linear-gradient(135deg, #FF4F19, #E33600)',
    'talkdesk': 'linear-gradient(135deg, #4B0082, #3A006D)',
    'five9': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'salesforce': 'linear-gradient(135deg, #00A1E0, #0070D2)',
    'hubspot': 'linear-gradient(135deg, #FF7A59, #FF5C35)',
    'zoom': 'linear-gradient(135deg, #2D8CFF, #0B5FFF)',
};

function getBrandColor(name: string) {
    const lowerName = name.toLowerCase();
    for (const [brand, color] of Object.entries(brandColorMap)) {
        if (lowerName.includes(brand)) return color;
    }
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    return `linear-gradient(135deg, hsl(${h}, 70%, 45%), hsl(${(h + 40) % 360}, 70%, 35%))`;
}

function ProviderLogo({ name, url }: { name: string, url?: string }) {
    const [hasError, setHasError] = useState(false);

    // Intelligent Brand Stamp logic (Up to 8 characters)
    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        if (clean.length <= 8) return clean.toUpperCase();
        
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) {
            const abbr = words.map(w => w[0]).join('').toUpperCase();
            if (abbr.length >= 2) return abbr.substring(0, 8);
        }
        return clean.substring(0, 8).toUpperCase();
    }, [name]);

    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    return (
        <div className="relative h-12 w-12 flex-shrink-0 rounded-full overflow-hidden border-2 border-background bg-white shadow-md flex items-center justify-center">
            {url && !hasError ? (
                <Image
                    src={url}
                    alt={name}
                    fill
                    className="object-contain p-1"
                    unoptimized
                    onError={() => setHasError(true)}
                />
            ) : (
                <div 
                    className={cn(
                        "h-full w-full flex items-center justify-center font-black text-white px-1 leading-none text-center",
                        initials.length > 6 ? "text-[7px]" : initials.length > 4 ? "text-[9px]" : "text-[11px]"
                    )}
                    style={{ background: brandGradient }}
                >
                    <span>{initials}</span>
                </div>
            )}
        </div>
    );
}

function RecommendationCard({ recommendation, onSelect, isSelected, selectionDisabled }: { recommendation: RecommendedService, onSelect: () => void, isSelected: boolean, selectionDisabled: boolean }) {
  const { matchScore, reason, ...service } = recommendation;
  const cartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      logoPath: service.logoUrl || service.logoPath,
      logoHint: service.logoHint,
  };
  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow duration-300 border-primary/10">
        <div className="relative h-44 w-full">
            <Image 
                src={service.imageUrl} 
                alt={service.title} 
                fill 
                className="object-cover" 
                data-ai-hint={service.imageHint}
            />
            <div className="absolute top-3 right-3">
                <ProviderLogo name={service.seller.name} url={service.logoUrl} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-4">
                <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="font-bold text-sm">{service.rating}</span>
                    <span className="text-xs text-muted-foreground">({service.reviews} reviews)</span>
                </div>
            </div>
        </div>
        <CardHeader className="p-4 space-y-1">
            <CardTitle className="text-lg line-clamp-1">{service.title}</CardTitle>
            <CardDescription className="text-xs font-medium uppercase tracking-wider text-primary">{service.seller.name}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow space-y-4">
             <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold uppercase text-primary tracking-widest">Match Relevance</p>
                    <p className="text-sm font-black text-primary">{Math.round(matchScore * 100)}%</p>
                </div>
                <Progress value={matchScore * 100} className="h-1.5" />
             </div>
             <div>
                <p className="text-xs font-bold mb-1 flex items-center gap-1.5 uppercase text-muted-foreground">
                    <CheckCircle2 className="h-3 w-3 text-primary" />
                    Consultant Note
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed italic">&quot;{reason}&quot;</p>
             </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col gap-3 items-stretch border-t mt-2">
            <div className="flex gap-2 pt-4">
                <div className="flex-grow">
                    <CartControls item={cartItem} size="sm" className="w-full h-10" />
                </div>
                 <Button asChild variant="outline" size="icon" className="h-10 w-10 shrink-0">
                    <Link href={`/dashboard/messages?recipient=${service.seller.id}`} title="Chat with Partner">
                        <MessageSquare className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
             <Button asChild variant="ghost" size="sm" className="w-full text-xs font-bold">
                <Link href={`/services/${service.id}`}>View Full Capabilities <ArrowRight className="ml-2 h-3 w-3" /></Link>
            </Button>
             <div className="flex items-center justify-center space-x-2 pt-2 border-t w-full opacity-80">
                <Checkbox
                    id={`compare-${service.id}`}
                    onCheckedChange={onSelect}
                    checked={isSelected}
                    disabled={selectionDisabled && !isSelected}
                    className="h-3.5 w-3.5"
                />
                <label
                    htmlFor={`compare-${service.id}`}
                    className="text-[11px] font-bold uppercase tracking-tight cursor-pointer"
                >
                    Add to Comparison
                </label>
            </div>
        </CardFooter>
    </Card>
  )
}

export default function MatchPage() {
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedService[] | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<Service[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  const categories = Object.keys(categoryDetails).sort();
  
  const keywordsByCategory = Object.entries(categoryDetails).reduce(
    (acc, [category, details]) => {
      acc[category] = details.keywords;
      return acc;
    },
    {} as Record<string, string[]>
  );

  const expertiseByCategory = Object.entries(categoryDetails).reduce(
    (acc, [category, details]) => {
      acc[category] = details.expertise;
      return acc;
    },
    {} as Record<string, string[]>
  );

  const form = useForm<MatchFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        serviceCategory: '',
        expertise: '',
        keywords: '',
        budget: 'undisclosed',
        timeline: 'undetermined',
        companySize: 'undisclosed',
        projectDescription: ''
    }
  });

  const selectedCategory = form.watch('serviceCategory');

  async function onSubmit(values: MatchFormValues) {
    setError(null);
    setRecommendations(null);
    setIsExpanded(false);
    startTransition(async () => {
      const result = await findMatchingProviders(values);
      if (result.error) {
        setError(result.error);
      } else if (result.recommendations) {
        setRecommendations(result.recommendations);
        setStep(2);
      }
    });
  }
  
  const hasMoreRecommendations = recommendations && recommendations.length > 3;
  const displayedRecommendations = isExpanded ? recommendations : recommendations?.slice(0, 3);
  const hiddenCount = recommendations ? recommendations.length - 3 : 0;

  const handleSelectService = (service: Service) => {
    const isSelected = selectedForComparison.some(s => s.id === service.id);

    if (isSelected) {
        setSelectedForComparison(selectedForComparison.filter(s => s.id !== service.id));
    } else {
        if (selectedForComparison.length >= 4) {
            toast({
                variant: 'destructive',
                title: 'Selection Limit Reached',
                description: 'You can compare a maximum of 4 services.'
            });
            return;
        }
        setSelectedForComparison([...selectedForComparison, service]);
    }
  };
  
  const handleCompare = () => {
    const ids = selectedForComparison.map(s => s.id).join(',');
    router.push(`/compare?ids=${ids}`);
  };

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-xl">
                <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black tracking-tight uppercase italic">Smart Match</h1>
                <p className="text-muted-foreground text-sm font-medium">
                    {step === 1 ? "Guided consultant for technology partners." : "Optimized recommendations based on your requirements."}
                </p>
            </div>
        </div>
        {step === 2 && (
            <Button variant="outline" size="sm" onClick={() => { setStep(1); setRecommendations(null); }} className="h-10">
                <ArrowLeft className="mr-2 h-4 w-4" /> Refine Requirements
            </Button>
        )}
      </div>
      
      <AnimatePresence mode="wait">
        {step === 1 ? (
            <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
            >
                <Card className="border-none shadow-xl bg-card overflow-hidden">
                    <div className="h-2 bg-primary/20 w-full">
                        <motion.div className="h-full bg-primary" initial={{ width: "0%" }} animate={{ width: "50%" }} />
                    </div>
                    <CardHeader className="p-8">
                        <CardTitle className="text-2xl font-bold">Project Consultation</CardTitle>
                        <CardDescription>Tell our engine about your project to unlock the most relevant technology matches.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                            {/* Technical Requirements */}
                            <div className="space-y-6">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary/60 border-b pb-2">1. Technical Scope</h3>
                                <div className="grid md:grid-cols-3 gap-8">
                                    <FormField
                                        control={form.control}
                                        name="serviceCategory"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <Briefcase className="h-3.5 w-3.5 text-chart-1" />
                                                    Category
                                                </FormLabel>
                                                <Select onValueChange={(value) => {
                                                    field.onChange(value);
                                                    form.setValue('keywords', '');
                                                    form.setValue('expertise', '');
                                                }} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20 focus:ring-primary"><SelectValue placeholder="Industry domain..." /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent className="max-h-[300px]">
                                                    {categories.map(category => (
                                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                                    ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="expertise"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <Award className="h-3.5 w-3.5 text-chart-2" />
                                                    Expertise
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20 focus:ring-primary"><SelectValue placeholder="Technical focus..." /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                    {(expertiseByCategory[selectedCategory] || []).map(expertise => (
                                                        <SelectItem key={expertise} value={expertise}>{expertise}</SelectItem>
                                                    ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="keywords"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <KeyRound className="h-3.5 w-3.5 text-chart-3" />
                                                    Primary Need
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20 focus:ring-primary"><SelectValue placeholder="Key capability..." /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                    {(keywordsByCategory[selectedCategory] || []).map(keyword => (
                                                        <SelectItem key={keyword} value={keyword}>{keyword}</SelectItem>
                                                    ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Business Context */}
                            <div className="space-y-6">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary/60 border-b pb-2">2. Business Context</h3>
                                <div className="grid md:grid-cols-3 gap-8">
                                    <FormField
                                        control={form.control}
                                        name="budget"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <DollarSign className="h-3.5 w-3.5 text-chart-4" />
                                                    Monthly Budget
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20">
                                                            <SelectValue placeholder="Select range..." />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="undisclosed">Not Disclosed</SelectItem>
                                                        <SelectItem value="<$1k">Under $1,000</SelectItem>
                                                        <SelectItem value="$1k-$5k">$1,000 - $5,000</SelectItem>
                                                        <SelectItem value="$5k-$20k">$5,000 - $20,000</SelectItem>
                                                        <SelectItem value="$20k+">$20,000+</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="timeline"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <Clock className="h-3.5 w-3.5 text-chart-5" />
                                                    Target Timeline
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20">
                                                            <SelectValue placeholder="Select target..." />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="undetermined">Undetermined</SelectItem>
                                                        <SelectItem value="Immediate">Immediate / ASAP</SelectItem>
                                                        <SelectItem value="1-3 months">1-3 Months</SelectItem>
                                                        <SelectItem value="3-6 months">3-6 Months</SelectItem>
                                                        <SelectItem value="6+ months">6+ Months</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="companySize"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                    <Users className="h-3.5 w-3.5 text-primary" />
                                                    Organization Size
                                                </FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12 text-sm font-semibold border-muted-foreground/20">
                                                            <SelectValue placeholder="Employee count..." />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="undisclosed">Not Disclosed</SelectItem>
                                                        <SelectItem value="1-50">1-50 Employees</SelectItem>
                                                        <SelectItem value="51-200">51-200 Employees</SelectItem>
                                                        <SelectItem value="201-1000">201-1000 Employees</SelectItem>
                                                        <SelectItem value="1000+">1000+ Employees</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Project Summary */}
                            <div className="space-y-6">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary/60 border-b pb-2">3. Project Summary</h3>
                                <FormField
                                    control={form.control}
                                    name="projectDescription"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Textarea 
                                                    placeholder="Describe your specific goals and any legacy systems we should be aware of. Our AI analyzes this text to improve provider relevance." 
                                                    className="min-h-[140px] resize-none border-muted-foreground/20 focus-visible:ring-primary text-sm p-4 leading-relaxed bg-muted/20" 
                                                    {...field} 
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit" size="lg" disabled={isPending} className="h-14 px-10 font-black uppercase tracking-widest text-xs group shadow-lg shadow-primary/20">
                                    {isPending ? (
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    ) : (
                                        <>Match with Partners <Sparkles className="ml-2 h-4 w-4 transition-transform group-hover:scale-125" /></>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Form>
                    </CardContent>
                </Card>
            </motion.div>
        ) : (
            <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
            >
                {recommendations && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {displayedRecommendations?.map((rec, i) => (
                            <motion.div
                                key={rec.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <RecommendationCard 
                                    recommendation={rec}
                                    onSelect={() => handleSelectService(rec)}
                                    isSelected={selectedForComparison.some(s => s.id === rec.id)}
                                    selectionDisabled={selectedForComparison.length >= 4 && !selectedForComparison.some(s => s.id === rec.id)}
                                />
                            </motion.div>
                        ))}
                    </div>
                )}

                {hasMoreRecommendations && (
                    <div className="text-center pt-4">
                        <Button variant="outline" onClick={() => setIsExpanded(!isExpanded)} className="h-12 px-8 font-bold border-primary/20 text-primary hover:bg-primary/5">
                            {isExpanded ? 'View Top 3 Only' : `Unlock ${hiddenCount} More Verified Match${hiddenCount > 1 ? 'es' : ''}`}
                        </Button>
                    </div>
                )}
            </motion.div>
        )}
      </AnimatePresence>

        {isPending && (
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] flex flex-col items-center justify-center text-center p-8">
                <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <Sparkles className="h-16 w-16 text-primary mb-6" />
                </motion.div>
                <h3 className="text-2xl font-black uppercase italic tracking-tight">Consulting AI</h3>
                <p className="text-muted-foreground mt-2 max-w-xs font-medium">Evaluating provider alignment against your business and technical profile...</p>
                <div className="w-48 mt-8">
                    <Progress value={undefined} className="h-1" />
                </div>
            </div>
        )}

        {error && (
            <Alert variant="destructive" className="mt-8">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Alignment Issue</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        <ComparisonToolbar 
            selectedServices={selectedForComparison}
            onCompare={handleCompare}
            onClear={() => setSelectedForComparison([])}
        />
    </div>
  );
}
