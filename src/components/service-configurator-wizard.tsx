
'use client';

import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, FormProvider } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, ArrowRight, MessageSquare, Star, Loader2, Sparkles } from 'lucide-react';
import type { Service } from '@/lib/types';
import { allGeneratedServices } from "@/lib/providers";
import type { CartItem } from '@/context/cart-context';
import { CartControls } from '@/components/cart-controls';
import { generateServiceRecommendation } from '@/ai/flows/generate-service-recommendation';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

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

function RecommendationCard({ service, justification }: { service: Service, justification: string }) {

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
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> Our Top Recommendation</CardTitle>
                <CardDescription>{justification}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex flex-col sm:flex-row gap-6">
                    <div className="relative w-full sm:w-1/3 h-40 rounded-md overflow-hidden">
                        <Image src={service.imageUrl} alt={service.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-bold">{service.title}</h3>
                        <p className="text-muted-foreground">by {service.seller.name}</p>
                        <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 text-primary fill-primary" />
                            <span className="font-bold">{service.rating.toFixed(1)}</span>
                            <span className="text-muted-foreground">({service.reviews} reviews)</span>
                        </div>
                        <p className="text-2xl font-bold pt-2">${service.price.toLocaleString()}/mo</p>
                    </div>
                 </div>
                 <div className="flex flex-col sm:flex-row gap-2 pt-4">
                    <CartControls item={cartItem} />
                    <Button asChild variant="secondary" className="w-full sm:w-auto">
                        <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Chat with Seller
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href={`/services/${service.id}`}>
                            View Details
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

export function ServiceConfiguratorWizard({ config, serviceCategory }: ServiceConfiguratorWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<{service: Service, justification: string} | null>(null);
  const [error, setError] = useState<string | null>(null);
  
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
    if (!stepConfig.dependsOn) return true; // Always show steps without dependencies
    const { field, value } = stepConfig.dependsOn;
    const fieldValue = formData[field];

    // For radio/select, it's a direct comparison
    // For checkbox, check if the array includes the value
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
             const recommendedService = allGeneratedServices.find(s => s.id === result.recommendedServiceId);
             if (recommendedService) {
                 setRecommendation({service: recommendedService, justification: result.justification});
             } else {
                 setError('The AI recommended a service that could not be found.');
             }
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
      setRecommendation(null);
      setError(null);
      // Don't reset step index, so user returns to the last question
    } else if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleStartOver = () => {
      methods.reset();
      setCurrentStepIndex(0);
      setIsComplete(false);
      setRecommendation(null);
      setError(null);
  }

  if (isComplete) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Configuration Summary</CardTitle>
                    <CardDescription>Here is a summary of your selections. Based on this, we are generating a recommendation for you.</CardDescription>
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
                    <p className="text-muted-foreground mt-2">Our AI is finding the best provider for you.</p>
                </Card>
            )}

            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Recommendation Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {recommendation && (
                <RecommendationCard service={recommendation.service} justification={recommendation.justification} />
            )}

            <Button onClick={handleStartOver} variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Start Over</Button>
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

    