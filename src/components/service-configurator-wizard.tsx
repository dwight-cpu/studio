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
import { ArrowLeft, ArrowRight, MessageSquare, Star, Loader2, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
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
                <Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold" {...field} />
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
                  <Slider min={question.min} max={question.max} step={question.step} value={field.value} onValueChange={field.onChange} className="flex-1" />
                  <div className="w-16 h-10 flex items-center justify-center bg-primary/10 rounded-xl border border-primary/20 font-black text-primary">{field.value?.[0]}</div>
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
                  <SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold"><SelectValue placeholder="Select option..." /></SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl">
                  {question.options?.map(option => <SelectItem key={option} value={option} className="text-xs font-bold uppercase py-2.5">{option}</SelectItem>)}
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
                        <FormControl><Checkbox checked={checkboxField.value?.includes(option)} onCheckedChange={(checked) => checked ? checkboxField.onChange([...(checkboxField.value || []), option]) : checkboxField.onChange(checkboxField.value?.filter((v: string) => v !== option))} /></FormControl>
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
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {question.options?.map(option => (
                    <FormItem key={option} className="flex items-center space-x-3 space-y-0 border-2 border-transparent bg-muted/20 p-4 rounded-xl hover:bg-muted/30 transition-all cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                      <FormControl><RadioGroupItem value={option} /></FormControl>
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
    const cartItem: CartItem = { id: service.id, name: service.title, provider: service.seller.name, price: service.price, quantity: 1, logoPath: service.logoPath, logoHint: service.logoHint };
    return (
        <Card className="flex flex-col h-full overflow-hidden border-none shadow-xl bg-card/50 backdrop-blur-md group hover:border-primary/20 transition-all rounded-[2rem]">
            <CardHeader className="p-6">
                <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="space-y-1 min-w-0">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{service.seller.name}</p>
                        <CardTitle className="text-lg font-bold leading-tight line-clamp-2 italic uppercase">{service.title}</CardTitle>
                    </div>
                    <BrandIdentity name={service.seller.name} logoPath={service.logoPath} logoUrl={service.logoUrl} size="sm" className="h-12 w-16 shadow-lg shrink-0" />
                </div>
                <div className="flex items-center gap-3">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    <span className="text-xs font-black">{service.rating.toFixed(1)}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">({service.reviews} reviews)</span>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-6 px-6">
                 <div className="bg-white/50 p-4 rounded-2xl border border-primary/10">
                    <div className="flex justify-between mb-2"><p className="text-[9px] font-black uppercase text-primary">Alignment</p><p className="text-sm font-black text-primary">{Math.round(service.matchScore)}%</p></div>
                    <Progress value={service.matchScore} className="h-1.5" />
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed font-medium italic">&quot;{service.justification}&quot;</p>
            </CardContent>
            <CardFooter className="p-6 pt-0 flex flex-col gap-3">
                <div className="flex gap-2 pt-4 border-t border-white/5">
                    <CartControls item={cartItem} className="flex-1 h-11 font-black uppercase text-[10px] rounded-xl" />
                     <Button asChild variant="outline" size="icon" className="h-11 w-11 shrink-0 rounded-xl"><Link href={`/dashboard/messages?recipient=${service.seller.id}`}><MessageSquare className="h-4 w-4" /></Link></Button>
                </div>
                 <Button asChild variant="ghost" size="sm" className="w-full font-black uppercase text-[9px] h-9"><Link href={`/services/${service.id}`}>Details <ArrowRight className="ml-2 h-3 w-3" /></Link></Button>
                <div className="flex items-center justify-center space-x-2 pt-2 border-t border-white/5 opacity-60"><Checkbox id={`compare-${service.id}`} onCheckedChange={onSelect} checked={isSelected} disabled={selectionDisabled && !isSelected} className="h-3.5 w-3.5" /><label htmlFor={`compare-${service.id}`} className="text-[9px] font-black uppercase cursor-pointer">Compare</label></div>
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
  
  const methods = useForm({ defaultValues: config.steps.flatMap(s => s.questions).reduce((acc, q) => { if (q.name) { if (q.type === 'slider') (acc as any)[q.name] = [q.defaultValue]; else if (q.type === 'checkbox-group') (acc as any)[q.name] = []; else (acc as any)[q.name] = q.defaultValue || ''; } return acc; }, {}) });
  const formData = methods.watch();
  const visibleSteps = config.steps.filter(s => !s.dependsOn || (Array.isArray(formData[s.dependsOn.field]) ? formData[s.dependsOn.field].includes(s.dependsOn.value) : formData[s.dependsOn.field] === s.dependsOn.value));
  const totalSteps = visibleSteps.length;
  const currentStep = visibleSteps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / totalSteps) * 100;

  const handleNext = async () => {
    if (await methods.trigger(currentStep.questions.map(q => q.name))) {
      if (currentStepIndex < totalSteps - 1) setCurrentStepIndex(currentStepIndex + 1);
      else {
        setIsComplete(true);
        startTransition(async () => {
          try { setRecommendations((await generateServiceRecommendation({ serviceCategory, userConfiguration: formData })).recommendations); }
          catch(e: any) { setError(e.message || "Recommendation failure."); }
        });
      }
    }
  };

  const handleSelectService = (s: Service) => {
    const isSelected = selectedForComparison.some(svc => svc.id === s.id);
    if (isSelected) setSelectedForComparison(selectedForComparison.filter(svc => svc.id !== s.id));
    else if (selectedForComparison.length < 4) setSelectedForComparison([...selectedForComparison, s]);
    else toast({ variant: 'destructive', title: 'Limit Reached', description: 'Max 4 services.' });
  };

  if (isComplete) {
    return (
        <div className="space-y-10">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-xl rounded-[2rem] overflow-hidden">
                <div className="bg-primary/10 px-8 py-6 border-b border-white/5"><CardTitle className="text-xl font-black uppercase italic">Requirement Profile</CardTitle></div>
                <CardContent className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4">
                    {Object.entries(formData).map(([key, value]) => {
                        if (!value || (Array.isArray(value) && value.length === 0)) return null;
                        const label = config.steps.flatMap(s => s.questions).find(q => q.name === key)?.label || key;
                        return <div key={key} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0"><span className="text-[10px] font-black uppercase text-muted-foreground/60">{label}</span><span className="text-xs font-bold uppercase">{Array.isArray(value) ? value.join(', ') : String(value)}</span></div>
                    })}
                </CardContent>
                <CardFooter className="bg-muted/10 p-6 flex justify-between"><Button onClick={() => { setCurrentStepIndex(0); setIsComplete(false); setRecommendations(null); }} variant="ghost" className="font-bold uppercase text-[10px]">Re-configure</Button><Badge variant="outline" className="h-10 px-6 border-primary/20 text-primary font-black uppercase tracking-[0.2em]">SECURE SESSION</Badge></CardFooter>
            </Card>
            {isPending && <Card className="flex flex-col items-center justify-center p-16 bg-card/30 rounded-[2rem]"><Loader2 className="h-16 w-16 text-primary animate-spin" /><p className="mt-4 font-black uppercase text-[10px] opacity-60">Analyzing Architecture...</p></Card>}
            {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
            {recommendations && (
                 <div className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {(isExpanded ? recommendations : recommendations.slice(0, 3)).map(rec => (
                            <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={rec.id}><RecommendationCard service={rec} onSelect={() => handleSelectService(rec)} isSelected={selectedForComparison.some(s => s.id === rec.id)} selectionDisabled={selectedForComparison.length >= 4} /></motion.div>
                        ))}
                    </div>
                    {!isExpanded && recommendations.length > 3 && <div className="text-center"><Button variant="outline" onClick={() => setIsExpanded(true)} className="h-14 px-10 border-primary/20 text-primary font-black uppercase text-[10px] rounded-2xl">View All Providers ({recommendations.length - 3} more)</Button></div>}
                </div>
            )}
            <ComparisonToolbar selectedServices={selectedForComparison} onCompare={() => router.push(`/compare?ids=${selectedForComparison.map(s => s.id).join(',')}`)} onClear={() => setSelectedForComparison([])} />
        </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-xl rounded-[2rem] overflow-hidden">
        <div className="bg-primary h-1.5 w-full"><motion.div className="h-full bg-indigo-400" initial={{ width: 0 }} animate={{ width: `${progress}%` }} /></div>
        <CardHeader className="p-8"><CardTitle className="text-2xl font-black uppercase italic">{currentStep.title}</CardTitle><CardDescription className="font-bold text-[10px] uppercase">Lifecycle Stage {currentStepIndex + 1}/{totalSteps}</CardDescription></CardHeader>
        <CardContent className="p-8 pt-0 space-y-10">{currentStep.questions.map(q => <div key={q.name} className="space-y-2">{renderQuestion(q, methods.control)}</div>)}</CardContent>
        <CardFooter className="p-8 pt-0 flex justify-between gap-4"><Button variant="ghost" onClick={() => setCurrentStepIndex(currentStepIndex - 1)} disabled={currentStepIndex === 0} className="font-bold uppercase text-[10px]">Back</Button><Button onClick={handleNext} className="font-black uppercase text-[11px] h-14 px-10 shadow-xl shadow-primary/20 rounded-xl">{currentStepIndex === totalSteps - 1 ? 'Execute Matching' : 'Continue'}</Button></CardFooter>
      </Card>
    </FormProvider>
  );
}
