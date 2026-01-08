
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Assistant } from './assistant';

interface AssistantContextType {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  
  const value = { isOpen, setOpen };

  return (
    <AssistantContext.Provider value={value}>
      {children}
      <Assistant />
    </AssistantContext.Provider>
  );
}

export function useAssistant() {
  const context = useContext(AssistantContext);
  if (context === undefined) {
    throw new Error('useAssistant must be used within an AssistantProvider');
  }
  return context;
}
