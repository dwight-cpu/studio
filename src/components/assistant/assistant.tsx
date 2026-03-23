'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Send, Bot, User, ArrowRight, Loader2, Maximize, Minimize, Mic, MicOff, Share2, GripHorizontal, RefreshCcw } from 'lucide-react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { runAssistant, generateAudioForText } from '@/app/actions/assistant-action';
import type { AssistantMessage } from '@/lib/types';
import ReactMarkdown from 'react-markdown';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import { useAssistant } from './assistant-context';
import { useToast } from '@/hooks/use-toast';
import { useIsMobile } from '@/hooks/use-mobile';

function getTtsText(content: AssistantMessage['content']): string {
  return content
    .filter((part) => !!part.text)
    .map((part) => part.text)
    .join(' \n ');
}

function ToolButton({ toolRequest, onAction }: { toolRequest: any; onAction: (url: string) => void }) {
  if (toolRequest.name === 'requestNavigation') {
    return (
      <Button
        variant="outline"
        size="sm"
        className="mt-2 h-auto py-2.5 px-4 text-left justify-start whitespace-normal break-words w-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-all"
        onClick={() => onAction(toolRequest.input.url)}
        aria-label={`Navigate to ${toolRequest.input.description}`}
      >
        <span className="flex-1 font-bold text-[11px] uppercase tracking-tight leading-tight">{toolRequest.input.description}</span>
        <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 opacity-50" />
      </Button>
    );
  }
   if (toolRequest.name === 'initiateContract' || toolRequest.name === 'initiateServiceRequest') {
    const serviceUrl = toolRequest.output?.match(/redirect to: (.*)/)?.[1] || toolRequest.input?.url;
    if (serviceUrl) {
      return (
        <Button
          variant="default"
          size="sm"
          className="mt-2 h-auto py-2.5 px-4 text-left justify-start whitespace-normal break-words w-full font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20"
          onClick={() => onAction(serviceUrl)}
          aria-label="Proceed to secure service request"
        >
          <span className="flex-1">Proceed to Service Request</span>
          <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
        </Button>
      );
    }
  }
  return null;
}

export function AssistantChatWindow() {
  const { isOpen, setOpen } = useAssistant();
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { user } = useUser();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();

  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        setInput(finalTranscript + interimTranscript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
            toast({
                variant: 'destructive',
                title: 'No Speech Detected',
                description: "We couldn't hear you. Please make sure your microphone is unmuted and try again.",
            });
        } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
             toast({
                variant: 'destructive',
                title: 'Microphone Access Denied',
                description: 'Please enable microphone permissions in your browser settings to use voice input.',
            });
        } else if (event.error === 'network') {
            toast({
                variant: 'destructive',
                title: 'Network Error',
                description: 'Speech recognition requires an internet connection. Please check your network and try again.',
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Speech Recognition Error',
                description: `An error occurred: ${event.error}. Please try again.`,
            });
        }
        setIsRecording(false);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
        recognitionRef.current?.stop();
    }
  }, [toast]);

  const handleToggleRecording = () => {
    if (!recognitionRef.current) {
         toast({
            variant: 'destructive',
            title: 'Unsupported Feature',
            description: 'Speech recognition is not supported in your browser.',
        });
        return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (error) {
         console.error('Could not start speech recognition:', error);
         toast({
            variant: 'destructive',
            title: 'Could Not Start Recording',
            description: 'Please ensure microphone permissions are granted and try again.',
        });
      }
    }
  };


  const handleClose = () => {
    setOpen(false);
  };
  
  const handleToggleExpand = () => setIsExpanded(!isExpanded);

  const handleClear = () => {
      setMessages([]);
      setInput('');
      toast({ title: 'Thread Reset', description: 'Session initialized for new request.' });
  };
  
  const handleAction = (url: string) => {
    if (!user && (url.startsWith('/contract') || url.startsWith('/commerce'))) {
      router.push('/login');
    } else {
      router.push(url);
    }
    setOpen(false);
  };

  const handleShare = () => {
    const subject = "Letnix Assistant Chat Summary";
    let body = "Here is a summary of my conversation with the Letnix AI Assistant:\n\n";

    messages.forEach(msg => {
        const prefix = msg.role === 'model' ? 'Assistant: ' : 'You: ';
        const textContent = msg.content
            .filter(part => part.text)
            .map(part => part.text)
            .join('\n');
        body += `${prefix}${textContent}\n\n`;
    });

    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    if (navigator.share) {
        navigator.share({
            title: subject,
            text: body,
        }).catch((error) => {
            console.log('Error sharing:', error);
            window.location.href = mailtoLink;
        });
    } else {
        window.location.href = mailtoLink;
    }
  };

  const handleSend = () => {
    if (!input.trim() || isPending) return;

    const userMessage: AssistantMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: [{ text: input }],
    };
    
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    const promptToSend = input;
    setInput('');

    startTransition(async () => {
      const textResponse = await runAssistant({
        history: currentMessages,
        prompt: promptToSend,
      });

      const modelMessageId = crypto.randomUUID();
      const modelMessage: AssistantMessage = {
        id: modelMessageId,
        ...textResponse,
      };

      setMessages((prev) => [...prev, modelMessage]);
      
      const textForSpeech = getTtsText(modelMessage.content);
      if (textForSpeech) {
          generateAudioForText(textForSpeech).then(audioUrl => {
              if (audioUrl) {
                  setMessages(prev =>
                      prev.map(msg =>
                          msg.id === modelMessageId
                              ? { ...msg, audio: audioUrl }
                              : msg
                      )
                  );
              }
          });
      }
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
    <>
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-[60]" aria-hidden="true" />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            drag={!isMobile}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={constraintsRef}
            dragMomentum={false}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "fixed right-6 z-[70]",
              isMobile ? "bottom-24" : "bottom-6",
              isExpanded ? "w-[90vw] max-w-[800px] h-[80vh]" : "w-full max-w-md h-[70vh] max-h-[600px]"
            )}
            role="dialog"
            aria-labelledby="assistant-title"
            aria-modal="true"
          >
            <Card className="w-full h-full flex flex-col shadow-2xl overflow-hidden border-2 border-primary/10">
              <motion.div
                onPointerDown={(e) => !isMobile && dragControls.start(e)}
                className={cn("bg-muted/30 border-b relative", !isMobile && "cursor-grab active:cursor-grabbing")}
              >
                {!isMobile && (
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 opacity-20" aria-hidden="true">
                        <GripHorizontal className="h-4 w-4" />
                    </div>
                )}
                <CardHeader className="flex-row items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-xl">
                        <Bot className="h-6 w-6 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <CardTitle id="assistant-title" className="text-sm font-black uppercase tracking-tight">Letnix Assistant</CardTitle>
                        <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Global Strategy Guide</CardDescription>
                      </div>
                  </div>
                  <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={handleClear} className="h-8 w-8 hover:bg-primary/5" aria-label="Reset Conversation">
                          <RefreshCcw className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={handleShare} className="h-8 w-8 hover:bg-primary/5" aria-label="Share Chat History">
                          <Share2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={handleToggleExpand} className="h-8 w-8 hover:bg-primary/5" aria-label={isExpanded ? "Minimize Chat" : "Maximize Chat"}>
                          {isExpanded ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" onClick={handleClose} className="h-8 w-8 hover:bg-destructive/5 hover:text-destructive" aria-label="Close Assistant">
                          <X className="h-4 w-4" />
                      </Button>
                  </div>
                </CardHeader>
              </motion.div>
              <CardContent className="flex-1 overflow-hidden p-0 bg-white">
                <ScrollArea className="h-full" ref={scrollAreaRef} style={{ overscrollBehavior: 'contain' }}>
                  <div className="p-4 space-y-4">
                     <div className={cn('flex items-start gap-3', 'justify-start')}>
                       <AvatarIcon aria-hidden="true"><Bot className="h-5 w-5" /></AvatarIcon>
                       <div className="flex flex-col gap-2 max-w-[85%]">
                          <div className={cn('rounded-2xl px-4 py-3', 'prose prose-sm max-w-full break-words shadow-sm bg-muted/50 border')}>
                            <ReactMarkdown>Welcome to the Letnix IT Marketplace! How can I help you find or compare services today?</ReactMarkdown>
                          </div>
                        </div>
                     </div>
                    {messages.map((msg) => (
                      <div key={msg.id} className={cn('flex w-full items-start gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                        {msg.role === 'model' && <AvatarIcon aria-hidden="true"><Bot className="h-5 w-5 text-primary" /></AvatarIcon>}
                        <div className="flex flex-col gap-1 items-start w-full max-w-[85%]">
                          {msg.audio && (
                            <audio controls src={msg.audio} className="w-full h-10 mb-2">
                                Your browser does not support the audio element.
                            </audio>
                          )}
                          <div className={cn(
                            'rounded-2xl px-4 py-3 shadow-sm border w-full overflow-hidden',
                            'prose prose-sm max-w-full break-words',
                            msg.role === 'user' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted/50 border-border'
                          )}>
                            {msg.content.map((part, partIndex) => (
                              <div key={partIndex} className="break-words w-full">
                                {part.text && <ReactMarkdown className="break-words whitespace-pre-wrap">{part.text}</ReactMarkdown>}
                                {part.toolRequest && <ToolButton toolRequest={part.toolRequest} onAction={handleAction} />}
                                {(part.toolResponse && (part.toolResponse.name === 'initiateContract' || part.toolResponse.name === 'initiateServiceRequest')) && (
                                  <ToolButton toolRequest={part.toolResponse} onAction={handleAction} />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                        {msg.role === 'user' && <AvatarIcon className="bg-primary/10 border-primary/20" aria-hidden="true"><User className="h-5 w-5 text-primary" /></AvatarIcon>}
                      </div>
                    ))}
                    {isPending && (
                        <div className="flex gap-3 justify-start" aria-busy="true">
                             <AvatarIcon aria-hidden="true"><Bot className="h-5 w-5 text-primary animate-pulse" /></AvatarIcon>
                             <div className="rounded-2xl px-4 py-3 bg-muted/50 border flex items-center">
                                <Loader2 className="h-5 w-5 animate-spin text-primary/40" aria-label="Assistant is thinking" />
                             </div>
                        </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4 bg-muted/10 border-t">
                <div className="relative w-full flex items-center gap-2">
                  <Input
                    placeholder="Ask about a service..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    disabled={isPending}
                    className="h-12 bg-white rounded-xl shadow-inner border-border focus-visible:ring-primary"
                    aria-label="Message Input"
                  />
                  <div className="flex items-center gap-1">
                    <Button
                        size="icon"
                        className="h-10 w-10 rounded-xl"
                        onClick={handleToggleRecording}
                        disabled={isPending}
                        variant={isRecording ? 'destructive' : 'ghost'}
                        aria-label={isRecording ? "Stop voice input" : "Start voice input"}
                    >
                        {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5 text-primary" />}
                    </Button>
                    <Button
                        size="icon"
                        className="h-10 w-10 rounded-xl shadow-lg shadow-primary/20"
                        onClick={handleSend}
                        disabled={isPending || !input.trim()}
                        aria-label="Send Message"
                    >
                        <Send className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const AvatarIcon = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={cn("w-9 h-9 rounded-full bg-secondary flex items-center justify-center shrink-0 border shadow-sm", className)}>
        {children}
    </div>
);

export function FloatingWidgetButton() {
  const { isOpen, setOpen } = useAssistant();
  const constraintsRef = useRef(null);
  const isMobile = useIsMobile();

  return (
    <>
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-[60]" aria-hidden="true" />
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            drag={!isMobile}
            dragConstraints={constraintsRef}
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className={cn(
                "fixed right-6 z-[70]",
                isMobile ? "bottom-24" : "bottom-6",
                !isMobile && "cursor-grab active:cursor-grabbing"
            )}
          >
            <Button
              size="icon"
              className="rounded-2xl w-16 h-16 shadow-2xl shadow-primary/20 hover:scale-105 transition-transform"
              onClick={() => setOpen(true)}
              aria-label="Open Letnix AI Assistant"
            >
              <Bot className="h-8 w-8" aria-hidden="true" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
