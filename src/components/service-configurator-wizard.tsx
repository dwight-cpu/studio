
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
import { ArrowLeft, ArrowRight, MessageSquare, Star, Loader2, Sparkles } from 'lucide-react';
import type { Service, RecommendedService } from '@/lib/types';
import type { CartItem } from '@/context/cart-context';
import { CartControls } from '@/components/cart-controls';
import { generateServiceRecommendation } from '@/ai/flows/generate-service-recommendation';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ComparisonToolbar } from '@/components/comparison-toolbar';
import { useToast } from '@/hooks/use-toast';

// Types from the JSON structure
type Question = {
  name: string;
  label: string;
  type: 'slider' | 'select' | 'checkbox-group' | 'radio-group';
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
    case 'slider':
      return (
        <FormField
          control={control}
          name={question.name}
          defaultValue={[question.defaultValue]}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{question.label}</FormLabel>
              <FormControl>
                <div className="flex items-center gap-4">
                  <Slider
                    min={question.min}
                    max={question.max}
                    step={question.step}
                    value={field.value}
                    onValueChange={field.onChange}
                    className="w-[85%]"
                  />
                  <span className="w-[15%] text-center font-bold text-primary">{field.value?.[0]}</span>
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
              <FormLabel>{question.label}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select an option" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {question.options?.map(option => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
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
              <FormLabel>{question.label}</FormLabel>
              <div className="space-y-2">
                {question.options?.map(option => (
                  <FormField
                    key={option}
                    control={control}
                    name={question.name}
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(option)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...(field.value || []), option])
                                : field.onChange(field.value?.filter((value: string) => value !== option));
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-normal">{option}</FormLabel>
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
              <FormLabel>{question.label}</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  {question.options?.map(option => (
                    <FormItem key={option} className="flex items-center space-x-3 space-y-0 border p-3 rounded-md has-[:checked]:border-primary">
                      <FormControl>
                        <RadioGroupItem value={option} />
                      </FormControl>
                      <FormLabel className="font-normal w-full cursor-pointer">{option}</FormLabel>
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
        <Card className="flex flex-col h-full overflow-hidden">
            <CardHeader>
                <CardTitle className="text-lg">{service.title}</CardTitle>
                <CardDescription>by {service.seller.name}</CardDescription>
                <div className="flex items-center gap-2 pt-1">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="font-bold">{service.rating}</span>
                    <span className="text-sm text-muted-foreground">({service.reviews} reviews)</span>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                 <div>
                    <p className="text-sm font-semibold mb-1">Match Score: {Math.round(service.matchScore)}%</p>
                    <Progress value={service.matchScore} />
                 </div>
                 <div>
                    <p className="text-sm font-semibold">Reason:</p>
                    <p className="text-sm text-muted-foreground line-clamp-3">{service.justification}</p>
                 </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 items-stretch">
                <div className="flex flex-col sm:flex-row gap-2">
                    <CartControls item={cartItem} />
                     <Button asChild variant="secondary" size="sm" className="w-full flex-grow">
                        <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Chat
                        </Link>
                    </Button>
                </div>
                 <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={`/services/${service.id}`}>View Details</Link>
                </Button>
                <div className="flex items-center space-x-2 pt-2 border-t w-full mt-2">
                    <Checkbox
                        id={`compare-${service.id}`}
                        onCheckedChange={onSelect}
                        checked={isSelected}
                        disabled={selectionDisabled && !isSelected}
                    />
                    <label
                        htmlFor={`compare-${service.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Compare
                    </label>
                </div>
            </CardFooter>
        </Card>
    );
}

export function ServiceConfiguratorWizard({ config, serviceCategory }: ServiceConfiguratorWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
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
                  (acc as any)[q.name] = q.defaultValue;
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


  if (isComplete) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Configuration Summary</CardTitle>
                    <CardDescription>Here is a summary of your selections. Based on this, we have generated our top recommendations for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                {Object.entries(formData).map(([key, value]) => {
                    if (!value || (Array.isArray(value) && value.length === 0)) return null;
                    const questionLabel = config.steps.flatMap(s => s.questions).find(q => q.name === key)?.label || key.replace(/([A-Z])/g, ' $1');

                    return (
                        <div key={key} className="flex justify-between border-b pb-2">
                            <span className="font-medium capitalize">{questionLabel}</span>
                            <span className="text-muted-foreground text-right">{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                        </div>
                    )
                })}
                </CardContent>
            </Card>

            {isPending && (
                <Card className="flex flex-col items-center justify-center p-8 text-center min-h-[200px]">
                    <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
                    <h3 className="text-xl font-semibold">Analyzing your needs...</h3>
                    <p className="text-muted-foreground mt-2">Our AI is finding the best providers for you.</p>
                </Card>
            )}

            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Recommendation Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {recommendations && (
                 <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <Sparkles className="text-primary h-6 w-6" />
                        <h2 className="text-2xl font-bold">Your Top Matches</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {recommendations.map(rec => (
                            <RecommendationCard 
                                key={rec.id} 
                                service={rec} 
                                onSelect={() => handleSelectService(rec)}
                                isSelected={selectedForComparison.some(s => s.id === rec.id)}
                                selectionDisabled={selectedForComparison.length >= 4 && !selectedForComparison.some(s => s.id === rec.id)}
                            />
                        ))}
                    </div>
                </div>
            )}

            <Button onClick={handleStartOver} variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Start Over</Button>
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
      <Card>
        <CardHeader>
          <Progress value={progress} className="mb-4" />
          <CardTitle>{currentStep.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {currentStep.questions.map(q => (
              <div key={q.name}>
                {renderQuestion(q, methods.control)}
              </div>
            ))}
          </form>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handleBack} disabled={currentStepIndex === 0 && !isComplete}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <Button onClick={handleNext}>
            {currentStepIndex === totalSteps - 1 ? 'Finish & Get Recommendation' : 'Next'} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
