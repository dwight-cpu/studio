'use client';

import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { ArrowLeft, ArrowRight, MessageSquare, Star, Loader2, Sparkles, CheckCircle2, ShieldCheck, ChevronDown } from 'lucide-react';
import type { Service, RecommendedService } from '@/lib/types';
import type { CartItem } from '@/context/cart-context';
import { CartControls } from '@/components/cart-controls';
import { generateServiceRecommendation } from '@/ai/flows/generate-service-recommendation';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ComparisonToolbar } from '@/components/comparison-toolbar';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';
import { BrandIdentity } from './brand-identity';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// Types from the JSON structure
type Question = {
  name: string;
  label: string;
  type: 'slider' | 'select' | 'checkbox-group' | 'radio-group' | 'text';
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: any;
};

type Step = {
  id: string;
  title: string;
  questions: Question[];
  dependsOn?: {
    field: string;
    value: string;
  }
};

export type ConfiguratorConfig = {
  title: string;
  description: string;
  steps: Step[];
};

interface ServiceConfiguratorWizardProps {
  config: ConfiguratorConfig;
  serviceCategory: string;
}

const renderQuestion = (question: Question, control: any) => {
  switch (question.type) {
    case 'text':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={question.defaultValue || ''}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{question.label}</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter full physical address (Street, City, Zip)..." 
                  className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    case 'slider':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={[question.defaultValue]}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{question.label}</FormLabel>
              <FormControl>
                <div className="flex items-center gap-6 pt-2">
                  <Slider
                    min={question.min}
                    max={question.max}
                    step={question.step}
                    value={field.value}
                    onValueChange={field.onChange}
                    className="flex-1"
                  />
                  <div className="w-16 h-10 flex items-center justify-center bg-primary/10 rounded-xl border border-primary/20 font-black text-primary">
                    {field.value?.[0]}
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    case 'select':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={question.defaultValue}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{question.label}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold"><SelectValue placeholder="Select an option" /></SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl">
                  {question.options?.map(option => (
                    <SelectItem key={option} value={option} className="text-xs font-bold uppercase tracking-wide py-2.5">{option}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    case 'checkbox-group':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={[]}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{question.label}</FormLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {question.options?.map(option => (
                  <FormField
                    key={option}
                    control={control}
                    name={question.name}
                    render={({ field: checkboxField }) => (
                      <FormItem className="flex items-center space-x-3 space-y-0 p-4 rounded-xl border-2 border-transparent bg-muted/20 hover:bg-muted/30 transition-all cursor-pointer has-[:checked]:border-primary/40 has-[:checked]:bg-primary/5">
                        <FormControl>
                          <Checkbox
                            checked={checkboxField.value?.includes(option)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? checkboxField.onChange([...(checkboxField.value || []), option])
                                : checkboxField.onChange(checkboxField.value?.filter((value: string) => value !== option));
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-bold text-xs uppercase tracking-tight w-full cursor-pointer">{option}</FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    case 'radio-group':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={question.defaultValue}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{question.label}</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
                >
                  {question.options?.map(option => (
                    <FormItem key={option} className="flex items-center space-x-3 space-y-0 border-2 border-transparent bg-muted/20 p-4 rounded-xl hover:bg-muted/30 transition-all cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                      <FormControl>
                        <RadioGroupItem value={option} />
                      </FormControl>
                      <FormLabel className="font-bold text-xs uppercase tracking-tight w-full cursor-pointer">{option}</FormLabel>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    default:
      return null;
  }
};

function RecommendationCard({ service, onSelect, isSelected, selectionDisabled }: { service: RecommendedService, onSelect: () => void, isSelected: boolean, selectionDisabled: boolean }) {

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
        <Card className="flex flex-col h-full overflow-hidden border-none shadow-xl bg-card/50 backdrop-blur-md group hover:border-primary/20 transition-all rounded-[2rem]">
            <CardHeader className="p-6">
                <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="space-y-1 min-w-0">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{service.seller.name}</p>
                        <CardTitle className="text-lg font-bold leading-tight line-clamp-2 italic uppercase">{service.title}</CardTitle>
                    </div>
                    <BrandIdentity name={service.seller.name} logoPath={service.logoPath} logoUrl={service.logoUrl} size="sm" className="h-12 w-16 shadow-lg ring-1 ring-white/10 shrink-0" />
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center bg-primary/10 px-2 py-0.5 rounded text-primary">
                        <Star className="h-3.5 w-3.5 fill-primary mr-1" />
                        <span className="text-xs font-black">{service.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">({service.reviews} reviews)</span>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6 px-6">
                 <div className="bg-white/50 p-4 rounded-2xl border border-primary/10 shadow-inner">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] font-black uppercase text-primary tracking-[0.3em]">Registry Alignment</p>
                        <p className="text-sm font-black text-primary italic">{Math.round(service.matchScore)}%</p>
                    </div>
                    <Progress value={service.matchScore} className="h-1.5" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <CheckCircle2 className="h-3 w-3 text-primary" />
                        Intelligence Justification
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed font-medium italic">&quot;{service.justification}&quot;</p>
                 </div>
            </CardContent>
            <CardFooter className="p-6 pt-0 flex flex-col gap-3 items-stretch">
                <div className="flex gap-2 pt-4 border-t border-white/5">
                    <div className="flex-1">
                        <CartControls item={cartItem} className="w-full h-11 font-black uppercase tracking-widest text-[10px] rounded-xl" />
                    </div>
                     <Button asChild variant="outline" size="icon" className="h-11 w-11 shrink-0 border-primary/20 bg-white hover:bg-primary/5 text-primary rounded-xl">
                        <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                            <MessageSquare className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
                 <Button asChild variant="ghost" size="sm" className="w-full font-black uppercase tracking-widest text-[9px] h-9 text-primary hover:bg-primary/5">
                    <Link href={`/services/${service.id}`}>Detailed Specifications <ArrowRight className="ml-2 h-3 w-3" /></Link>
                </Button>
                <div className="flex items-center justify-center space-x-2 pt-2 border-t border-white/5 w-full opacity-60 hover:opacity-100 transition-opacity">
                    <Checkbox
                        id={`compare-${service.id}`}
                        onCheckedChange={onSelect}
                        checked={isSelected}
                        disabled={selectionDisabled && !isSelected}
                        className="h-3.5 w-3.5"
                    />
                    <label
                        htmlFor={`compare-${service.id}`}
                        className="text-[9px] font-black uppercase tracking-[0.2em] cursor-pointer"
                    >
                        Matrix Compare
                    </label>
                </div>
            </CardFooter>
        </Card>
    );
}

export function ServiceConfiguratorWizard({ config, serviceCategory }: ServiceConfiguratorWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<RecommendedService[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedForComparison, setSelectedForComparison] = useState<Service[]>([]);
  const router = useRouter();
  const { toast } = useToast();
  
  const methods = useForm({
      defaultValues: config.steps.flatMap(s => s.questions).reduce((acc, q) => {
          if (q.name) {
              if (q.type === 'slider') {
                  (acc as any)[q.name] = [q.defaultValue];
              } else if (q.type === 'checkbox-group') {
                  (acc as any)[q.name] = [];
              }
              else {
                  (acc as any)[q.name] = q.defaultValue || '';
              }
          }
          return acc;
      }, {})
  });
  
  const formData = methods.watch();

  const visibleSteps = config.steps.filter(stepConfig => {
    if (!stepConfig.dependsOn) return true;
    const { field, value } = stepConfig.dependsOn;
    const fieldValue = formData[field];
    if (Array.isArray(fieldValue)) {
        return fieldValue.includes(value);
    }
    return fieldValue === value;
  });

  const totalSteps = visibleSteps.length;
  const currentStep = visibleSteps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / totalSteps) * 100;

  const handleNext = async () => {
    const isStepValid = await methods.trigger(currentStep.questions.map(q => q.name));
    
    if (currentStep.questions.some(q => q.name === 'deploymentAddress')) {
        if (!formData.deploymentAddress) {
            methods.setError('deploymentAddress', { message: 'Physical business address required for regional pinning.' });
            return;
        }
    }

    if (isStepValid) {
      if (currentStepIndex < totalSteps - 1) {
        setCurrentStepIndex(currentStepIndex + 1);
      } else {
        setIsComplete(true);
        startTransition(async () => {
          try {
             const result = await generateServiceRecommendation({
                 serviceCategory,
                 userConfiguration: formData
             });
             setRecommendations(result.recommendations);
          } catch(e: any) {
              console.error(e);
              setError(e.message || "An error occurred while generating the recommendation.");
          }
        });
      }
    }
  };

  const handleBack = () => {
    if (isComplete) {
      setIsComplete(false);
      setRecommendations(null);
      setError(null);
      setIsExpanded(false);
    } else if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleStartOver = () => {
      methods.reset();
      setCurrentStepIndex(0);
      setIsComplete(false);
      setRecommendations(null);
      setError(null);
      setSelectedForComparison([]);
      setIsExpanded(false);
  }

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

  const displayedRecommendations = isExpanded ? recommendations : recommendations?.slice(0, 3);

  if (isComplete) {
    return (
        <div className="space-y-10">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-xl rounded-[2rem] overflow-hidden">
                <div className="bg-primary/10 px-8 py-6 border-b border-white/5">
                    <CardTitle className="text-xl font-black uppercase italic tracking-tight">Requirement Profile</CardTitle>
                    <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Anchoring configuration to intelligence matching engine.</CardDescription>
                </div>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                        {Object.entries(formData).map(([key, value]) => {
                            if (!value || (Array.isArray(value) && value.length === 0)) return null;
                            const questionLabel = config.steps.flatMap(s => s.questions).find(q => q.name === key)?.label || key.replace(/([A-Z])/g, ' $1');

                            return (
                                <div key={key} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 max-w-[180px]">{questionLabel}</span>
                                    <span className="text-xs font-bold uppercase text-right pl-4">{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                                </div>
                            )
                        })}
                    </div>
                </CardContent>
                <CardFooter className="bg-muted/10 p-6 flex justify-between">
                    <Button onClick={handleStartOver} variant="ghost" className="font-bold uppercase tracking-widest text-[10px] h-10 px-6"><ArrowLeft className="mr-2 h-3.5 w-3.5" /> Re-configure</Button>
                    <Badge variant="outline" className="h-10 px-6 border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-[0.2em] gap-2">
                        <ShieldCheck className="h-4 w-4" /> SECURE SESSION
                    </Badge>
                </CardFooter>
            </Card>

            {isPending && (
                <Card className="flex flex-col items-center justify-center p-16 text-center min-h-[300px] border-none shadow-2xl bg-card/30 rounded-[2rem]">
                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                        <Loader2 className="h-16 w-16 text-primary animate-spin relative z-10" />
                    </div>
                    <h3 className="text-2xl font-black uppercase italic tracking-tight">Ecosystem Analysis...</h3>
                    <p className="text-muted-foreground mt-2 max-w-xs font-bold uppercase tracking-widest text-[10px]">Comparing your architecture against verified provider capabilities.</p>
                </Card>
            )}

            {error && (
                <Alert variant="destructive" className="rounded-[2rem] shadow-xl">
                    <AlertTitle className="font-black uppercase italic">Alignment Issue</AlertTitle>
                    <AlertDescription className="font-medium">{error}</AlertDescription>
                </Alert>
            )}

            {recommendations && (
                 <div className="space-y-12">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary/10 p-3 rounded-2xl">
                                <Sparkles className="text-primary h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-foreground">
                                    {isExpanded ? "Domain Ecosystem" : "Strategic Matches"}
                                </h2>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">
                                    {isExpanded ? `Full Ranked Registry (${recommendations.length} Providers)` : "Verified high-fidelity alignment recommendations."}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {displayedRecommendations?.map(rec => (
                            <motion.div 
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                key={rec.id}
                            >
                                <RecommendationCard 
                                    service={rec} 
                                    onSelect={() => handleSelectService(rec)}
                                    isSelected={selectedForComparison.some(s => s.id === rec.id)}
                                    selectionDisabled={selectedForComparison.length >= 4 && !selectedForComparison.some(s => s.id === rec.id)}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {!isExpanded && recommendations.length > 3 && (
                        <div className="text-center pt-8">
                            <Button 
                                variant="outline" 
                                onClick={() => setIsExpanded(true)}
                                className="h-14 px-10 border-primary/20 text-primary font-black uppercase tracking-[0.2em] text-[10px] bg-white hover:bg-primary/5 shadow-xl rounded-2xl group"
                            >
                                Discover All Verified Providers ({recommendations.length - 3} more)
                                <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
                            </Button>
                        </div>
                    )}
                </div>
            )}

            <ComparisonToolbar 
                selectedServices={selectedForComparison}
                onCompare={handleCompare}
                onClear={() => setSelectedForComparison([])}
            />
        </div>
    );
  }


  return (
    <FormProvider {...methods}>
      <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-xl rounded-[2rem] overflow-hidden">
        <div className="bg-primary h-1.5 w-full overflow-hidden">
            <motion.div className="h-full bg-indigo-400" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
        </div>
        <CardHeader className="p-8">
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-2xl font-black uppercase italic tracking-tighter">{currentStep.title}</CardTitle>
            <Badge variant="outline" className="h-7 px-3 font-black uppercase text-[9px] tracking-widest border-primary/20 bg-primary/5 text-primary">
                Lifecycle Stage {currentStepIndex + 1}/{totalSteps}
            </Badge>
          </div>
          <CardDescription className="font-bold text-xs uppercase tracking-widest text-muted-foreground/60">Configure your specific infrastructure requirements.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 pt-0">
          <form className="space-y-10">
            {currentStep.questions.map(q => (
              <div key={q.name} className="space-y-2">
                {renderQuestion(q, methods.control)}
              </div>
            ))}
          </form>
        </CardContent>
        <CardFooter className="p-8 pt-0 flex justify-between gap-4">
          <Button variant="ghost" onClick={handleBack} disabled={currentStepIndex === 0} className="font-bold uppercase tracking-widest text-[10px] h-12 px-8">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <Button onClick={handleNext} className="font-black uppercase tracking-widest text-[11px] h-14 px-10 shadow-xl shadow-primary/20 rounded-xl">
            {currentStepIndex === totalSteps - 1 ? 'Execute Matching Engine' : 'Continue'} 
            {currentStepIndex === totalSteps - 1 ? <Sparkles className="ml-3 h-5 w-5" /> : <ArrowRight className="ml-3 h-5 w-5" />}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}