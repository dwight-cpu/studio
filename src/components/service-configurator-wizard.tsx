
'use client';

import React, { useState } from 'react';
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
import { ArrowLeft, ArrowRight, MessageSquare, Star } from 'lucide-react';
import type { Service } from '@/lib/types';
import { allGeneratedServices } from "@/lib/providers";
import { useCart, type CartItem } from '@/context/cart-context';
import { CartControls } from '@/components/cart-controls';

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

type Recommendation = {
    service: Service;
    reason: string;
    score: number;
}

const getRecommendation = (formData: any, serviceCategory: string): Recommendation | null => {
    let servicesInCategory: Service[] = [];
    if (serviceCategory === 'Data Center') {
        servicesInCategory = allGeneratedServices.filter(s => s.category === 'Data Center Services');
    } else {
        servicesInCategory = allGeneratedServices.filter(s => s.category === serviceCategory);
    }

    if(servicesInCategory.length === 0) return null;
    
    const scoredServices = servicesInCategory.map(service => {
        let score = 0;
        let reasonParts: string[] = [];

        // Generic scoring based on rating
        score += service.rating;

        switch(serviceCategory) {
            case 'Firewall':
                const formFeatures = formData.securityFeatures || [];
                const matchingFeatures = service.features.filter(sf => formFeatures.some((ff: string) => sf.toLowerCase().includes(ff.toLowerCase()))).length;
                if (matchingFeatures > 0) {
                    score += matchingFeatures * 10;
                    reasonParts.push(`support for ${matchingFeatures} of your selected features`);
                }
                break;
            case 'Data Center':
                // Simple logic: higher score for more capacity. This is a placeholder.
                if (formData.rackUnits) {
                    score += formData.rackUnits[0] / 5; // e.g. up to ~8 points
                }
                reasonParts.push('its capacity options');
                break;
            case 'Internet Access':
                 const speedMap: Record<string, number> = { "100 Mbps": 100, "500 Mbps": 500, "1 Gbps": 1000, "2 Gbps": 2000, "10 Gbps": 10000 };
                 const requiredSpeed = speedMap[formData.connectionSpeed] || 0;
                 // A real implementation would parse speed from service.title or a data field
                 const serviceSpeedMatch = service.title.match(/(\d+)\s*(Mbps|Gbps)/);
                 if (serviceSpeedMatch) {
                    let serviceSpeed = parseInt(serviceSpeedMatch[1]);
                    if (serviceSpeedMatch[2] === 'Gbps') serviceSpeed *= 1000;
                    
                    if (serviceSpeed >= requiredSpeed) {
                        score += 20; // Big boost for meeting speed requirement
                        reasonParts.push(`meeting the ${formData.connectionSpeed} speed requirement`);
                    }
                 }
                break;
        }

        const reason = reasonParts.length > 0 
            ? `This provider is a good fit based on ${reasonParts.join(' and ')}.`
            : `This provider is recommended based on its high customer rating.`;

        return { service, score, reason };
    });

    const sortedServices = scoredServices.sort((a,b) => b.score - a.score);
    
    if (sortedServices.length > 0 && sortedServices[0].score > 5) {
        return {
            service: sortedServices[0].service,
            score: sortedServices[0].score,
            reason: sortedServices[0].reason,
        };
    }
    
    return null;
}

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
    const { service, reason } = recommendation;
    const { useCart } = require('@/context/cart-context');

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
                <CardTitle>Our Top Recommendation</CardTitle>
                <CardDescription>{reason}</CardDescription>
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
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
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

  const totalSteps = config.steps.length;
  const currentStep = config.steps[step];
  const progress = ((step + 1) / totalSteps) * 100;

  const handleNext = async () => {
    const isStepValid = await methods.trigger(currentStep.questions.map(q => q.name));
    if (isStepValid) {
      if (step < totalSteps - 1) {
        setStep(step + 1);
      } else {
        setIsComplete(true);
      }
    }
  };

  const handleBack = () => {
    if (isComplete) {
      setIsComplete(false);
    } else if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleStartOver = () => {
      methods.reset();
      setStep(0);
      setIsComplete(false);
  }

  if (isComplete) {
    const recommendation = getRecommendation(formData, serviceCategory);
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Configuration Summary</CardTitle>
                    <CardDescription>Here is a summary of your selections. Based on this, we have recommended a solution below.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                {Object.entries(formData).map(([key, value]) => {
                    if (!value || (Array.isArray(value) && value.length === 0)) return null;
                    return (
                        <div key={key} className="flex justify-between border-b pb-2">
                            <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <span className="text-muted-foreground text-right">{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                        </div>
                    )
                })}
                </CardContent>
            </Card>

            {recommendation ? (
                <RecommendationCard recommendation={recommendation} />
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>No exact match found</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">We couldn&apos;t find a perfect match based on your specific criteria. You can adjust your selections and try again, or browse all services in this category.</p>
                    </CardContent>
                </Card>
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
          <Button variant="outline" onClick={handleBack} disabled={step === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <Button onClick={handleNext}>
            {step === totalSteps - 1 ? 'Finish & Get Recommendation' : 'Next'} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
