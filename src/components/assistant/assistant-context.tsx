
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AssistantContextType {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  showWidget: boolean;
  setShowWidget: (show: boolean) => void;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [showWidget, setShowWidget] = useState(false);

  useEffect(() => {
    // This effect runs only on the client after hydration
    // It checks if the user has previously closed the widget in this session.
    if (sessionStorage.getItem('assistantClosedOnce') === 'true') {
      setShowWidget(false);
    } else {
      setShowWidget(true);
    }
  }, []);


  const handleSetOpen = (newIsOpen: boolean) => {
    setOpen(newIsOpen);
    // If the user explicitly closes the chat, hide the widget button for the session.
    if (!newIsOpen) {
      if (sessionStorage.getItem('assistantClosedOnce') !== 'true') {
        sessionStorage.setItem('assistantClosedOnce', 'true');
        setShowWidget(false);
      }
    }
  };


  const value = { isOpen, setOpen: handleSetOpen, showWidget, setShowWidget };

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
