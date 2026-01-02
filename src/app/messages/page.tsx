
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Sparkles, User as UserIcon, MessageSquarePlus } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { getAiChatResponse } from './action';
import { useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import Markdown from 'react-markdown';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Image from 'next/image';

type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
};

const suggestedPrompts = [
    "What is SD-WAN?",
    "Find me a provider for cloud security",
    "Compare MDR and XDR",
    "What services does Cisco offer?",
    "I need a new VoIP solution",
    "Show me data center services",
    "What is the price for Microsoft Azure?",
    "Find a provider for Dedicated Internet Access"
];

const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length > 1 && parts[1].length > 0) {
        return parts.map(n => n[0]).join('');
    }
    if (name.length > 1) {
        return name.substring(0, 2).toUpperCase();
    }
    return name.substring(0, 1).toUpperCase();
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { user } = useUser();

  const scrollToBottom = () => {
    setTimeout(() => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    }, 0);
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const submitMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: messageText,
    };
    
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    const historyForApi = newMessages.map(m => ({ role: m.role, content: m.text }));
    
    const modelMessageId = `model-${Date.now()}`;
    setMessages(prev => [...prev, { id: modelMessageId, role: 'model', text: '' }]);

    try {
      const responseStream = await getAiChatResponse(historyForApi);
      if (!responseStream) {
        throw new Error("No response stream from AI");
      }
      const reader = responseStream.getReader();
      const decoder = new TextDecoder();
      
      let fullResponse = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        setMessages(prev => {
            const updatedMessages = prev.map(m => 
                m.id === modelMessageId ? { ...m, text: fullResponse } : m
            );
            return updatedMessages;
        });
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
       setMessages(prev => {
            const updatedMessages = prev.map(m => 
                m.id === modelMessageId ? { ...m, text: 'Sorry, something went wrong. Please try again.' } : m
            );
            return updatedMessages;
        });
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitMessage(inputValue);
  };

  const handleSuggestedPromptClick = (prompt: string) => {
    submitMessage(prompt);
  }


  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-lg border">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <Sparkles className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">AI Agent Chat</h1>
                    <p className="text-muted-foreground mt-1">
                        Your intelligent assistant for the Volicron IT Marketplace.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            <Image 
                src="https://picsum.photos/seed/robot-assistant/800/600" 
                alt="AI Chat" 
                fill 
                className="object-cover" 
                data-ai-hint="robot assistant"
            />
        </div>
      </div>
      <div className="flex-1 flex flex-col border rounded-lg bg-card overflow-hidden min-h-0">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground py-16">
                <Sparkles className="mx-auto h-12 w-12 mb-4 text-primary/50" />
                <h2 className="text-xl font-medium">Volicron AI Assistant</h2>
                <p>How can I help you find the perfect technology solution today?</p>
              </div>
            )}
            {messages.map(message => (
              <div key={message.id} className={cn("flex items-start gap-4", message.role === 'user' ? "justify-end" : "")}>
                 {message.role === 'model' && (
                    <Avatar className="w-8 h-8 border-2 border-primary">
                        <AvatarFallback><Sparkles className="w-4 h-4"/></AvatarFallback>
                    </Avatar>
                 )}
                <div className={cn(
                  "rounded-lg px-4 py-3 max-w-2xl prose prose-p:my-0 prose-headings:my-2 dark:prose-invert break-words",
                  message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-secondary",
                  message.text === '' && isLoading && message.role === 'model' ? "animate-pulse" : ""
                )}>
                  {message.role === 'model' && <p className="font-bold text-sm mb-1">Volicron</p>}
                  <Markdown>{message.text || '...'}</Markdown>
                </div>
                 {message.role === 'user' && (
                     <Avatar className="w-8 h-8">
                        {user ? (
                            <>
                                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                                <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                            </>
                        ) : (
                            <AvatarFallback><UserIcon className="w-4 h-4"/></AvatarFallback>
                        )}
                    </Avatar>
                 )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t mt-auto bg-card">
          <form onSubmit={handleSendMessage} className="relative">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Ask about services, project needs, or providers..."
              className="pr-24 h-12"
              disabled={isLoading}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button type="button" variant="ghost" size="icon" className="h-9 w-9" disabled={isLoading}>
                            <MessageSquarePlus className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {suggestedPrompts.map((prompt, i) => (
                            <DropdownMenuItem key={i} onClick={() => handleSuggestedPromptClick(prompt)}>
                                {prompt}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button type="submit" size="icon" className="h-9 w-9" disabled={isLoading || !inputValue.trim()}>
                <Send className="h-4 w-4" />
                </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
