
'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Send, Bot, User, ArrowRight, Loader2, Maximize, Minimize } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { runAssistant } from '@/app/actions/assistant-action';
import type { AssistantMessage } from '@/lib/types';
import ReactMarkdown from 'react-markdown';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import { useAssistant } from './assistant-context';

function ToolButton({ toolRequest, onAction }: { toolRequest: any; onAction: (url: string) => void }) {
  if (toolRequest.name === 'requestNavigation') {
    return (
      <Button
        variant="outline"
        size="sm"
        className="mt-2"
        onClick={() => onAction(toolRequest.input.url)}
      >
        {toolRequest.input.description} <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    );
  }
   if (toolRequest.name === 'initiateContract' || toolRequest.name === 'initiateServiceRequest') {
    const serviceUrl = toolRequest.output.match(/redirect to: (.*)/)?.[1];
    if (serviceUrl) {
      return (
        <Button
          variant="default"
          size="sm"
          className="mt-2"
          onClick={() => onAction(serviceUrl)}
        >
          Proceed to Service Request <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      );
    }
  }
  return null;
}


function AssistantChatWindow() {
  const { isOpen, setOpen } = useAssistant();
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user } = useUser();

  const handleClose = () => {
    setOpen(false);
    if (!sessionStorage.getItem('assistantClosedOnce')) {
      sessionStorage.setItem('assistantClosedOnce', 'true');
    }
  };
  
  const handleToggleExpand = () => setIsExpanded(!isExpanded);
  
  const handleAction = (url: string) => {
    if (!user && (url.startsWith('/contract') || url.startsWith('/commerce'))) {
      router.push('/login');
    } else {
      router.push(url);
    }
    setOpen(false);
  };
  
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: AssistantMessage = {
      role: 'user',
      content: [{ text: input }],
    };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');

    startTransition(async () => {
      const response = await runAssistant({
        history: newMessages,
        prompt: input,
      });
      setMessages((prev) => [...prev, response]);
    });
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "fixed bottom-6 right-6 z-50 transition-all duration-300",
            isExpanded ? "w-[90vw] max-w-[800px] h-[80vh]" : "w-full max-w-md h-[70vh] max-h-[600px]"
          )}
        >
          <Card className="w-full h-full flex flex-col shadow-2xl">
            <CardHeader className="flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                  <Bot className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle>Volicron Assistant</CardTitle>
                    <CardDescription className="text-sm">Your AI guide to the IT Marketplace</CardDescription>
                  </div>
              </div>
               <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={handleToggleExpand} className="h-8 w-8">
                      {isExpanded ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                  </Button>
                  <Button variant="ghost" size="icon" onClick={handleClose} className="h-8 w-8">
                      <X className="h-5 w-5" />
                  </Button>
               </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full" ref={scrollAreaRef}>
                <div className="p-4 space-y-4">
                   <div className={cn('flex items-start gap-3', 'justify-start')}>
                     <AvatarIcon><Bot className="h-5 w-5" /></AvatarIcon>
                     <div className={cn('rounded-lg px-3 py-2 max-w-[85%]', 'prose prose-sm max-w-full break-words', 'bg-muted')}>
                        <ReactMarkdown>Welcome to the Volicron IT Marketplace! How can I help you find or compare services today?</ReactMarkdown>
                     </div>
                   </div>
                  {messages.map((msg, index) => (
                    <div key={index} className={cn('flex items-start gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                      {msg.role === 'model' && <AvatarIcon><Bot className="h-5 w-5" /></AvatarIcon>}
                      <div className={cn(
                        'rounded-lg px-3 py-2 max-w-[85%]',
                        'prose prose-sm max-w-full break-words',
                        msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                      )}>
                        {msg.content.map((part, partIndex) => (
                          <div key={partIndex}>
                            {part.text && <ReactMarkdown>{part.text}</ReactMarkdown>}
                            {part.toolRequest && <ToolButton toolRequest={part.toolRequest} onAction={handleAction} />}
                            {(part.toolResponse && (part.toolResponse.name === 'initiateContract' || part.toolResponse.name === 'initiateServiceRequest')) && (
                              <ToolButton toolRequest={part.toolResponse} onAction={handleAction} />
                            )}
                          </div>
                        ))}
                      </div>
                      {msg.role === 'user' && <AvatarIcon><User className="h-5 w-5" /></AvatarIcon>}
                    </div>
                  ))}
                  {isPending && (
                      <div className="flex gap-3 justify-start">
                           <AvatarIcon><Bot className="h-5 w-5" /></AvatarIcon>
                           <div className="rounded-lg px-3 py-2 bg-muted flex items-center">
                              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                           </div>
                      </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter>
              <div className="relative w-full">
                <Input
                  placeholder="Ask about a service or to compare categories..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  disabled={isPending}
                  className="h-11"
                />
                <Button
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                  onClick={handleSend}
                  disabled={isPending || !input.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const AvatarIcon = ({ children }: { children: React.ReactNode }) => (
    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 border">
        {children}
    </div>
);

function FloatingWidgetButton() {
    const { setOpen } = useAssistant();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Only show the widget if the user hasn't closed it in this session
        if (!sessionStorage.getItem('assistantClosedOnce')) {
            setIsVisible(true);
        }
    }, []);

    const handleClick = () => {
        setOpen(true);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-40"
        >
            <Button
                size="icon"
                className="rounded-full w-14 h-14 shadow-lg"
                onClick={handleClick}
            >
                <Bot className="h-7 w-7" />
            </Button>
        </motion.div>
    );
}

export function Assistant() {
    const { isOpen } = useAssistant();

    // The FloatingWidgetButton controls its own visibility.
    // We only show it if the main chat window is NOT open.
    return (
        <>
            {!isOpen && <FloatingWidgetButton />}
            <AssistantChatWindow />
        </>
    );
}

    