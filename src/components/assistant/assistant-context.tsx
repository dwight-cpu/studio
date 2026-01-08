
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Assistant } from './assistant';

interface AssistantContextType {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs only on the client, after hydration
    const hasBeenClosed = sessionStorage.getItem('assistantClosedOnce');
    if (!hasBeenClosed) {
      // If it has never been closed in this session, open it by default.
      setOpen(true);
    }
    setIsInitialized(true);
  }, []);

  const handleSetOpen = (newIsOpen: boolean) => {
    setOpen(newIsOpen);
    if (!newIsOpen) {
      // If the user is closing the widget, set the flag in sessionStorage.
      sessionStorage.setItem('assistantClosedOnce', 'true');
    }
  };
  
  const value = { isOpen, setOpen: handleSetOpen };

  // Before initialization (during SSR or first client render), render nothing to avoid hydration mismatches.
  if (!isInitialized) {
    return (
        <AssistantContext.Provider value={value}>
            {children}
        </AssistantContext.Provider>
    );
  }

  return (
    <AssistantContext.Provider value={value}>
      {children}
      {<Assistant />}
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
