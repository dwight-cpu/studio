
'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { conversations as mockConversations, users as mockUsers, currentUser, allServices } from '@/lib/data';
import type { Conversation, Message as MessageType, User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, MessageSquare, Loader2, Share2, Phone, Video } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';
import { useUser } from '@/firebase';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const getInitials = (name: string) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    return parts.map(p => p[0]).join('').toUpperCase();
};

function MessagesPageContent() {
    const { user: authUser, isUserLoading } = useUser();
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
    const [newMessage, setNewMessage] = useState('');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    useEffect(() => {
        const recipientId = searchParams.get('recipient');
        if (!recipientId) {
            if (!selectedConversationId && conversations.length > 0) {
                setSelectedConversationId(conversations[0].id);
            }
            return;
        }

        const existingConvo = conversations.find(c => c.participant.id === recipientId);
        if (existingConvo) {
            setSelectedConversationId(existingConvo.id);
        } else {
            const recipient = mockUsers.find(u => u.id === recipientId);
            if (recipient) {
                const newConvo: Conversation = {
                    id: `conv-${Date.now()}`,
                    participant: recipient,
                    messages: [],
                };
                setConversations(prev => [newConvo, ...prev]);
                setSelectedConversationId(newConvo.id);
            } else {
                // If recipient not in mockUsers, check all services for that seller
                const serviceWithRecipient = allServices.find(s => s.seller.id === recipientId);
                if (serviceWithRecipient) {
                    const newRecipient = serviceWithRecipient.seller;
                    // Add to mock users list so it can be found in subsequent renders
                    if (!mockUsers.some(u => u.id === newRecipient.id)) {
                        mockUsers.push(newRecipient);
                    }
                    const newConvo: Conversation = {
                        id: `conv-${Date.now()}`,
                        participant: newRecipient,
                        messages: [],
                    };
                    setConversations(prev => [newConvo, ...prev]);
                    setSelectedConversationId(newConvo.id);
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Recipient Not Found',
                        description: 'Could not find the seller you are trying to chat with.',
                    });
                }
            }
        }
        router.replace('/dashboard/messages', { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);
    
    if (isUserLoading) {
      return (
        <div className="flex h-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      );
    }
    
    if (!authUser) {
      const redirectUrl = encodeURIComponent(`${pathname}?${searchParams.toString()}`);
      return (
        <Card className="text-center p-8">
            <CardTitle>Please Log In</CardTitle>
            <CardDescription>You need to be logged in to view your messages.</CardDescription>
            <Button asChild className="mt-4"><Link href={`/login?redirect=${redirectUrl}`}>Login</Link></Button>
        </Card>
      );
    }

    const selectedConversation = conversations.find(c => c.id === selectedConversationId);
    
    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedConversationId) return;

        const updatedConversations = conversations.map(convo => {
            if (convo.id === selectedConversationId) {
                const newMessageObj: MessageType = {
                    id: `msg-${Date.now()}`,
                    senderId: currentUser.id,
                    text: newMessage,
                    timestamp: new Date().toISOString(),
                };
                return { ...convo, messages: [...convo.messages, newMessageObj] };
            }
            return convo;
        });
        setConversations(updatedConversations);
        setNewMessage('');
    };

    const handleShare = () => {
        if (!selectedConversation) return;

        const subject = `Conversation with ${selectedConversation.participant.name}`;
        let body = `Conversation Summary:\n\n`;

        selectedConversation.messages.forEach(msg => {
            const prefix = msg.senderId === currentUser.id ? 'You: ' : `${selectedConversation.participant.name}: `;
            body += `${prefix}${msg.text}\n`;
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
    
    const handleCallClick = () => {
        toast({
            title: "Feature Coming Soon",
            description: "Voice call functionality will be available in a future update."
        })
    }
    const handleVideoClick = () => {
        toast({
            title: "Feature Coming Soon",
            description: "Video call functionality will be available in a future update."
        })
    }


    return (
        <div className="h-[calc(100svh-150px)]">
            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 h-full">
                {/* Conversations List */}
                <Card className="md:col-span-1 xl:col-span-1 h-full flex flex-col">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <MessageSquare className="h-8 w-8 text-primary" />
                            <div>
                                <CardTitle>Messages</CardTitle>
                                <CardDescription>Your conversations</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0 flex-1">
                        <ScrollArea className="h-full">
                            {conversations.map(convo => {
                                const lastMessage = convo.messages[convo.messages.length - 1];
                                return (
                                    <div
                                        key={convo.id}
                                        className={cn(
                                            "flex items-center gap-3 p-3 cursor-pointer border-t",
                                            selectedConversationId === convo.id ? "bg-accent" : "hover:bg-accent/50"
                                        )}
                                        onClick={() => setSelectedConversationId(convo.id)}
                                    >
                                        <Avatar className="h-12 w-12 border">
                                            <AvatarImage src={convo.participant.avatarPath} alt={convo.participant.name} />
                                            <AvatarFallback>{getInitials(convo.participant.name)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 truncate">
                                            <p className="font-semibold truncate">{convo.participant.name}</p>
                                            {lastMessage ? (
                                                <p className="text-sm text-muted-foreground truncate">{lastMessage.text}</p>
                                            ) : (
                                                <p className="text-sm text-muted-foreground italic truncate">No messages yet</p>
                                            )}
                                        </div>
                                        {lastMessage && (
                                            <p className="text-xs text-muted-foreground whitespace-nowrap">
                                                {formatDistanceToNow(new Date(lastMessage.timestamp), { addSuffix: true })}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </ScrollArea>
                    </CardContent>
                </Card>

                {/* Message View */}
                <Card className="md:col-span-2 xl:col-span-3 h-full flex flex-col">
                    {selectedConversation ? (
                        <>
                            <CardHeader className="flex flex-row items-center justify-between gap-3 border-b">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={selectedConversation.participant.avatarPath} />
                                        <AvatarFallback>{getInitials(selectedConversation.participant.name)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{selectedConversation.participant.name}</p>
                                        <p className="text-sm text-muted-foreground">Online</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" onClick={handleCallClick}>
                                        <Phone className="h-5 w-5" />
                                        <span className="sr-only">Start call</span>
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={handleVideoClick}>
                                        <Video className="h-5 w-5" />
                                        <span className="sr-only">Start video call</span>
                                    </Button>
                                    <Button variant="ghost" size="icon" onClick={handleShare}>
                                        <Share2 className="h-5 w-5" />
                                        <span className="sr-only">Share Conversation</span>
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 p-4 overflow-hidden">
                                <ScrollArea className="h-full">
                                    <div className="space-y-4">
                                        {selectedConversation.messages.map(msg => (
                                            <div
                                                key={msg.id}
                                                className={cn(
                                                    "flex items-end gap-2",
                                                    msg.senderId === currentUser.id ? "justify-end" : "justify-start"
                                                )}
                                            >
                                                {msg.senderId !== currentUser.id && (
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarImage src={selectedConversation.participant.avatarPath} />
                                                        <AvatarFallback>{getInitials(selectedConversation.participant.name)}</AvatarFallback>
                                                    </Avatar>
                                                )}
                                                <div className={cn(
                                                    "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg",
                                                    msg.senderId === currentUser.id
                                                        ? "bg-primary text-primary-foreground"
                                                        : "bg-muted"
                                                )}>
                                                    <p className="text-sm">{msg.text}</p>
                                                    <p className="text-xs opacity-70 mt-1 text-right">
                                                        {format(new Date(msg.timestamp), 'p')}
                                                    </p>
                                                </div>
                                                {msg.senderId === currentUser.id && (
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarImage src={currentUser.avatarPath} />
                                                        <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
                                                    </Avatar>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                            <CardFooter className="border-t p-4">
                                <div className="flex w-full items-center gap-2">
                                    <Input
                                        placeholder="Type a message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                        disabled={!selectedConversationId}
                                    />
                                    <Button onClick={handleSendMessage} disabled={!newMessage.trim() || !selectedConversationId}><Send className="h-4 w-4" /></Button>
                                </div>
                            </CardFooter>
                        </>
                    ) : (
                        <div className="flex flex-col h-full items-center justify-center text-center p-8">
                            <MessageSquare className="h-16 w-16 text-muted-foreground/30 mb-4" />
                            <h3 className="text-xl font-semibold">Select a Conversation</h3>
                            <p className="text-muted-foreground mt-2">Choose a conversation from the left to start messaging.</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}

export default function MessagesPage() {
    return (
        <Suspense fallback={
            <div className="flex h-[calc(100vh-150px)] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        }>
            <MessagesPageContent />
        </Suspense>
    )
}
