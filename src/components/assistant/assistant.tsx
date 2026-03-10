'use client';

import React, { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Send, Bot, User, ArrowRight, Loader2, Maximize, Minimize, Mic, MicOff, Share2 } from 'lucide-react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { runAssistant, generateAudioForText } from '@/app/actions/assistant-action';
import type { AssistantMessage } from '@/lib/types';
import ReactMarkdown from 'react-markdown';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import { useAssistant } from './assistant-context';
import { useToast } from '@/hooks/use-toast';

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
        className="mt-2"
        onClick={() => onAction(toolRequest.input.url)}
      >
        {toolRequest.input.description} <ArrowRight className="ml-2 h-4 w-4" />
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
    } else {
        console.warn("Speech Recognition API not supported in this browser.");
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
      // 1. Get text-only response from assistant
      const textResponse = await runAssistant({
        history: currentMessages,
        prompt: promptToSend,
      });

      const modelMessageId = crypto.randomUUID();
      const modelMessage: AssistantMessage = {
        id: modelMessageId,
        ...textResponse,
        // Audio is initially undefined
      };

      // 2. Display the text message immediately
      setMessages((prev) => [...prev, modelMessage]);
      
      // 3. Fire-and-forget promise to fetch audio and update state when done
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
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-40" />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            drag
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={constraintsRef}
            dragMomentum={false}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "fixed bottom-6 right-6 z-50",
              isExpanded ? "w-[90vw] max-w-[800px] h-[80vh]" : "w-full max-w-md h-[70vh] max-h-[600px]"
            )}
          >
            <Card className="w-full h-full flex flex-col shadow-2xl">
              <motion.div
                onPointerDown={(e) => dragControls.start(e)}
                className="cursor-grab active:cursor-grabbing"
              >
                <CardHeader className="flex-row items-center justify-between">
                  <div className="flex items-center gap-3">
                      <Bot className="h-8 w-8 text-primary" />
                      <div>
                        <CardTitle>Letnix Assistant</CardTitle>
                        <CardDescription className="text-sm">Your AI guide to the IT Marketplace</CardDescription>
                      </div>
                  </div>
                  <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" onClick={handleShare} className="h-8 w-8">
                          <Share2 className="h-5 w-5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={handleToggleExpand} className="h-8 w-8">
                          {isExpanded ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                      </Button>
                      <Button variant="ghost" size="icon" onClick={handleClose} className="h-8 w-8">
                          <X className="h-5 w-5" />
                      </Button>
                  </div>
                </CardHeader>
              </motion.div>
              <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                  <div className="p-4 space-y-4">
                     <div className={cn('flex items-start gap-3', 'justify-start')}>
                       <AvatarIcon><Bot className="h-5 w-5" /></AvatarIcon>
                       <div className="flex flex-col gap-2 max-w-[85%]">
                          <div className={cn('rounded-lg px-3 py-2', 'prose prose-sm max-w-full break-words', 'bg-muted')}>
                            <ReactMarkdown>Welcome to the Letnix IT Marketplace! How can I help you find or compare services today?</ReactMarkdown>
                          </div>
                        </div>
                     </div>
                    {messages.map((msg) => (
                      <div key={msg.id} className={cn('flex w-full items-start gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                        {msg.role === 'model' && <AvatarIcon><Bot className="h-5 w-5" /></AvatarIcon>}
                        <div className="flex flex-col gap-1 items-start max-w-[85%]">
                          {msg.audio && (
                            <audio controls src={msg.audio} className="w-full h-10 mb-2">
                                Your browser does not support the audio element.
                            </audio>
                          )}
                          <div className={cn(
                            'rounded-lg px-3 py-2',
                            'prose prose-sm max-w-full break-words',
                            msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                          )}>
                            {msg.content.map((part, partIndex) => (
                              <div key={partIndex} className="break-words">
                                {part.text && <ReactMarkdown className="break-words">{part.text}</ReactMarkdown>}
                                {part.toolRequest && <ToolButton toolRequest={part.toolRequest} onAction={handleAction} />}
                                {(part.toolResponse && (part.toolResponse.name === 'initiateContract' || part.toolResponse.name === 'initiateServiceRequest')) && (
                                  <ToolButton toolRequest={part.toolResponse} onAction={handleAction} />
                                )}
                              </div>
                            ))}
                          </div>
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
                <div className="relative w-full flex items-center gap-2">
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
                    className="h-8 w-8"
                    onClick={handleToggleRecording}
                    disabled={isPending}
                    variant={isRecording ? 'destructive' : 'ghost'}
                  >
                    {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  </Button>
                  <Button
                    size="icon"
                    className="h-8 w-8"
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
    </>
  );
}

const AvatarIcon = ({ children }: { children: React.ReactNode }) => (
    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 border">
        {children}
    </div>
);

export function FloatingWidgetButton() {
  const { isOpen, setOpen } = useAssistant();
  const constraintsRef = useRef(null);

  return (
    <>
      {/* This invisible div defines the boundaries for dragging. */}
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-40" />
      
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 cursor-grab active:cursor-grabbing"
          >
            <Button
              size="icon"
              className="rounded-full w-14 h-14 shadow-lg"
              onClick={() => setOpen(true)}
            >
              <Bot className="h-7 w-7" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
