'use client';

import { useState, useTransition } from 'react';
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
import { Loader2, Sparkles, AlertCircle, Star, MessageSquare, Briefcase, Award, KeyRound, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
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

const formSchema = z.object({
  serviceCategory: z.string().min(1, "Please select a service category."),
  expertise: z.string().min(1, "Please select a required expertise."),
  keywords: z.string().min(1, "Please select a primary keyword."),
  projectDescription: z.string().optional(),
});

type MatchFormValues = z.infer<typeof formSchema>;

function ProviderLogo({ name, logoPath }: { name: string, logoPath: string }) {
    const logoUrl = useStorageUrl(logoPath);
    return (
        <div className="relative h-12 w-12 flex-shrink-0 rounded-full overflow-hidden border-2 border-background bg-white shadow-md">
            {logoUrl ? (
                <Image
                    src={logoUrl}
                    alt={name}
                    fill
                    className="object-contain p-1"
                />
            ) : (
                <div className="h-full w-full flex items-center justify-center bg-muted">
                    <span className="text-[10px] font-bold text-center text-primary">{name.slice(0, 3)}</span>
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
      logoPath: service.logoPath,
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
                <ProviderLogo name={service.seller.name} logoPath={service.logoPath} />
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
                    Why this match?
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
        setStep(2); // Move to results step
      }
    });
  }
  
  const handleNextStep = async () => {
      const isValid = await form.trigger(['serviceCategory', 'expertise', 'keywords']);
      if (isValid) {
          setStep(2);
      }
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
                    {step === 1 ? "Guided consultant for technology partners." : "Optimized recommendations based on your needs."}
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
                        <CardTitle className="text-2xl font-bold">What are you looking for?</CardTitle>
                        <CardDescription>Tell our engine about your project to unlock the most relevant technology matches.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <div className="grid md:grid-cols-3 gap-8">
                                <FormField
                                    control={form.control}
                                    name="serviceCategory"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest text-muted-foreground">
                                                <Briefcase className="h-3.5 w-3.5 text-primary" />
                                                1. Select Category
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
                                                <Award className="h-3.5 w-3.5 text-primary" />
                                                2. Required Expertise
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
                                                <KeyRound className="h-3.5 w-3.5 text-primary" />
                                                3. Primary Requirement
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
                            
                            <Separator className="bg-muted/50" />

                            <FormField
                                control={form.control}
                                name="projectDescription"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Additional Context (Optional)</FormLabel>
                                        <FormControl>
                                            <Textarea 
                                                placeholder="Describe your goals, constraints, and timeline. Our matching engine analyzes this text to improve provider relevance." 
                                                className="min-h-[120px] resize-none border-muted-foreground/20 focus:ring-primary text-sm p-4 leading-relaxed" 
                                                {...field} 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="flex justify-end pt-4">
                                <Button type="submit" size="lg" disabled={isPending} className="h-14 px-10 font-black uppercase tracking-widest text-xs group shadow-lg shadow-primary/20">
                                    {isPending ? (
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                    ) : (
                                        <>Analyze & Match <Sparkles className="ml-2 h-4 w-4 transition-transform group-hover:scale-125" /></>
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
                <h3 className="text-2xl font-black uppercase italic tracking-tight">Processing Requirements</h3>
                <p className="text-muted-foreground mt-2 max-w-xs font-medium">Scanning marketplace providers and evaluating technical alignment...</p>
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
