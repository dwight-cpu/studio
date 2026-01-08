
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AssistantContextType {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSetOpen = (newIsOpen: boolean) => {
    setIsOpen(newIsOpen);
    // If the user explicitly closes the chat, set a flag in sessionStorage.
    if (!newIsOpen) {
      if (typeof window !== 'undefined' && sessionStorage.getItem('assistantClosedOnce') !== 'true') {
        sessionStorage.setItem('assistantClosedOnce', 'true');
        // We need to force a re-render on the component that shows the widget
        // This is a bit of a hack, but it works. A better solution might involve
        // a more global state management that the button can subscribe to.
        window.dispatchEvent(new Event('storage'));
      }
    }
  };

  const value = { isOpen, setOpen: handleSetOpen };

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

    