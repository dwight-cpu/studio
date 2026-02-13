'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Service } from '@/lib/types';
import { allGeneratedServices } from "@/lib/providers";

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
        // This is the final step, go to summary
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

  // NOTE: This is a placeholder for the Phase 3 AI recommendation.
  const getRecommendation = (): Service | undefined => {
    const servicesInCategory = allGeneratedServices.filter(s => s.category === serviceCategory);
    if(servicesInCategory.length === 0) return undefined;
    // Simple logic: find service with highest rating.
    return servicesInCategory.sort((a,b) => b.rating - a.rating)[0];
  }

  const recommendation = getRecommendation();

  if (isComplete) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Configuration Summary</CardTitle>
                <CardDescription>Here is a summary of your selections. We will use this to recommend a solution.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {Object.entries(formData).map(([key, value]) => (
                   value && (
                    <div key={key} className="flex justify-between border-b pb-2">
                        <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="text-muted-foreground">{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                    </div>
                   )
               ))}
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4">
                <Button onClick={handleStartOver} variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Start Over</Button>
            </CardFooter>
        </Card>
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
            {step === totalSteps - 1 ? 'Finish & View Summary' : 'Next'} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
