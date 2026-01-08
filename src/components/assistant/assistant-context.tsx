
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AssistantContextType {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  isInitialized: boolean;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect now just marks the component as initialized on the client.
    // It no longer forces the chat to open by default.
    setIsInitialized(true);
  }, []);

  const value = { isOpen, setOpen, isInitialized };

  return (
    <AssistantContext.Provider value={value}>
      {children}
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
