'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { getAiChatResponse } from './action';
import { currentUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import Markdown from 'react-markdown';
import type { Part } from 'genkit';

type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
};

const getInitials = (name: string) => {
    if (!name) return 'AI';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return parts[0].substring(0, 2).toUpperCase();
};

const INITIAL_MESSAGE_ID = 'initial-1';

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
        id: INITIAL_MESSAGE_ID,
        role: 'model',
        text: 'Hello! I am your AI assistant for the Volicron IT Marketplace. How can I help you find the perfect technology solution today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: inputValue,
    };
    
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    const historyForApi = newMessages
      .filter(m => m.id !== INITIAL_MESSAGE_ID) // CRITICAL FIX: Exclude the initial hardcoded message
      .map(m => ({ role: m.role, content: m.text }));
    
    // Add an empty model message to start appending to
    const modelMessageId = `model-${Date.now()}`;
    setMessages(prev => [...prev, { id: modelMessageId, role: 'model', text: '' }]);

    try {
      const responseStream = await getAiChatResponse(historyForApi);
      const reader = responseStream.getReader();
      const decoder = new TextDecoder();
      
      let fullResponse = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          break;
        }
        const chunk = decoder.decode(value, { stream: true });
        
        try {
            const parts: Part[] = JSON.parse(chunk);
            const textContent = parts.map(part => part.text || '').join('');
            fullResponse += textContent;
            
            setMessages(prev => {
                const updatedMessages = prev.map(m => 
                    m.id === modelMessageId ? { ...m, text: fullResponse } : m
                );
                return updatedMessages;
            });
        } catch (e) {
             // In case of incomplete JSON chunks, just continue and wait for more data
             console.warn("Could not parse stream chunk:", chunk);
        }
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
  };


  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center gap-4 mb-8">
        <Sparkles className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">AI Agent Chat</h1>
      </div>
      <div className="flex-1 flex flex-col border rounded-lg bg-card overflow-hidden">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map(message => (
              <div key={message.id} className={cn("flex items-start gap-4", message.role === 'user' ? "justify-end" : "")}>
                 {message.role === 'model' && (
                    <Avatar className="w-8 h-8 border-2 border-primary">
                        <AvatarFallback><Sparkles className="w-4 h-4"/></AvatarFallback>
                    </Avatar>
                 )}
                <div className={cn(
                  "rounded-lg px-4 py-3 max-w-2xl prose prose-p:my-0 prose-headings:my-2 dark:prose-invert",
                  message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-secondary",
                  message.text === '' && isLoading && message.role === 'model' ? "animate-pulse" : ""
                )}>
                  <Markdown>{message.text || '...'}</Markdown>
                </div>
                 {message.role === 'user' && (
                    <Avatar className="w-8 h-8">
                        <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                        <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
                    </Avatar>
                 )}
              </div>
            ))}
             {isLoading && messages[messages.length-1].role === 'user' && (
                <div className="flex items-start gap-4">
                    <Avatar className="w-8 h-8 border-2 border-primary">
                        <AvatarFallback><Sparkles className="w-4 h-4"/></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg px-4 py-3 bg-secondary animate-pulse">...</div>
                </div>
             )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t mt-auto bg-card">
          <form onSubmit={handleSendMessage} className="relative">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Ask about services, project needs, or providers..."
              className="pr-12 h-12"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9" disabled={isLoading || !inputValue.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
