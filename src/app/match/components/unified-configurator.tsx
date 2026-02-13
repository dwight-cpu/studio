
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ServiceConfiguratorWizard, type ConfiguratorConfig } from '@/components/service-configurator-wizard';

export type ConfiguratorData = {
    [key: string]: ConfiguratorConfig;
};

interface UnifiedConfiguratorProps {
    configuratorData: ConfiguratorData;
}

export function UnifiedConfigurator({ configuratorData }: UnifiedConfiguratorProps) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    
    const serviceCategories = Object.keys(configuratorData).sort();
    const selectedConfig = selectedCategory ? configuratorData[selectedCategory] : null;

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Select a Service to Configure</CardTitle>
                    <CardDescription>Choose a service category from the list below to begin the configuration process.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Select onValueChange={(value) => setSelectedCategory(value)}>
                        <SelectTrigger className="w-full md:w-1/2">
                            <SelectValue placeholder="Select a service category..." />
                        </SelectTrigger>
                        <SelectContent>
                        {serviceCategories.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {selectedConfig && selectedCategory && (
                <ServiceConfiguratorWizard 
                    key={selectedCategory} // Use key to force re-mount when category changes
                    config={selectedConfig} 
                    serviceCategory={selectedCategory} 
                />
            )}
        </div>
    );
}
