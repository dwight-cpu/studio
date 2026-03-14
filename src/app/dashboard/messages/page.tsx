'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, addDoc, serverTimestamp, where, doc, setDoc, limit } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, MessageSquare, Loader2, Bot, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import type { Conversation, Message } from '@/lib/types';

const ADMIN_UID = 'PQXg3gsHbZYmWM01t1ZAaKUnR953';

export default function MessagesPage() {
    const { user, profile, isUserLoading } = useUser();
    const firestore = useFirestore();
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const isAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

    // Fetch conversations
    const conversationsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        if (isAdmin) {
            return query(collection(firestore, 'conversations'), orderBy('updatedAt', 'desc'), limit(50));
        }
        return query(
            collection(firestore, 'conversations'),
            where('participants', 'array-contains', user.uid),
            orderBy('updatedAt', 'desc')
        );
    }, [firestore, user, isAdmin]);

    const { data: conversations, isLoading: isLoadingConvos } = useCollection<Conversation>(conversationsQuery);

    // Fetch messages for selected conversation
    const messagesQuery = useMemoFirebase(() => {
        if (!firestore || !selectedConversationId) return null;
        return query(
            collection(firestore, 'conversations', selectedConversationId, 'messages'),
            orderBy('timestamp', 'asc')
        );
    }, [firestore, selectedConversationId]);

    const { data: messages, isLoading: isLoadingMessages } = useCollection<Message>(messagesQuery);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages]);

    // Handle initial conversation creation from URL recipient
    useEffect(() => {
        const recipientId = searchParams.get('recipient');
        if (recipientId && firestore && user && !isLoadingConvos) {
            const existing = conversations?.find(c => c.participants.includes(recipientId));
            if (existing) {
                setSelectedConversationId(existing.id);
            } else {
                // Initialize new conversation with Admin or Partner
                const conversationId = [user.uid, recipientId].sort().join('_');
                const convoRef = doc(firestore, 'conversations', conversationId);
                setDoc(convoRef, {
                    id: conversationId,
                    participants: [user.uid, recipientId],
                    participantNames: {
                        [user.uid]: user.displayName || 'User',
                        [recipientId]: searchParams.get('name') || 'Letnix Partner'
                    },
                    updatedAt: serverTimestamp(),
                    lastMessage: 'Conversation initiated'
                }, { merge: true });
                setSelectedConversationId(conversationId);
            }
        }
    }, [searchParams, firestore, user, conversations, isLoadingConvos]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !selectedConversationId || !firestore || !user) return;

        const messageData = {
            senderId: user.uid,
            text: newMessage,
            timestamp: serverTimestamp(),
        };

        try {
            await addDoc(collection(firestore, 'conversations', selectedConversationId, 'messages'), messageData);
            await setDoc(doc(firestore, 'conversations', selectedConversationId), {
                lastMessage: newMessage,
                updatedAt: serverTimestamp()
            }, { merge: true });
            setNewMessage('');
        } catch (e) {
            toast({ variant: 'destructive', title: 'Send Failed', description: 'Could not deliver message.' });
        }
    };

    if (isUserLoading || isLoadingConvos) {
        return <div className="flex h-[80vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    const selectedConvo = conversations?.find(c => c.id === selectedConversationId);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
            {/* Sidebar */}
            <Card className="md:col-span-1 border-none shadow-xl bg-card/30 flex flex-col overflow-hidden">
                <CardHeader className="bg-muted/20 border-b">
                    <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-primary" />
                        Conversations
                    </CardTitle>
                </CardHeader>
                <ScrollArea className="flex-1">
                    <div className="divide-y divide-white/5">
                        {conversations?.map(convo => {
                            const otherId = convo.participants.find(p => p !== user?.uid) || user?.uid;
                            const otherName = convo.participantNames?.[otherId!] || 'Marketplace User';
                            return (
                                <button
                                    key={convo.id}
                                    onClick={() => setSelectedConversationId(convo.id)}
                                    className={cn(
                                        "w-full text-left p-4 transition-colors hover:bg-primary/5",
                                        selectedConversationId === convo.id ? "bg-primary/10" : ""
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10 border shadow-sm">
                                            <AvatarImage src={`https://avatar.vercel.sh/${otherId}.png`} />
                                            <AvatarFallback className="font-bold text-xs">{otherName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-black uppercase truncate">{otherName}</p>
                                            <p className="text-[10px] text-muted-foreground truncate italic">{convo.lastMessage}</p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                        {(!conversations || conversations.length === 0) && (
                            <div className="p-8 text-center opacity-30 italic text-xs">No active threads.</div>
                        )}
                    </div>
                </ScrollArea>
            </Card>

            {/* Chat View */}
            <Card className="md:col-span-3 border-none shadow-xl bg-card flex flex-col overflow-hidden">
                {selectedConversationId ? (
                    <>
                        <CardHeader className="bg-muted/10 border-b flex flex-row items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/10 p-2 rounded-lg">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-sm font-black uppercase tracking-tight">
                                        {selectedConvo?.participantNames?.[selectedConvo.participants.find(p => p !== user?.uid)!] || 'Support Thread'}
                                    </CardTitle>
                                    <CardDescription className="text-[9px] font-bold uppercase tracking-widest text-primary/60">Real-time sync active</CardDescription>
                                </div>
                            </div>
                            {isAdmin && <Badge variant="outline" className="text-[9px] font-black uppercase border-primary/20 text-primary">Admin Console</Badge>}
                        </CardHeader>
                        <CardContent className="flex-1 p-6 overflow-hidden">
                            <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                                <div className="space-y-6">
                                    {messages?.map(msg => (
                                        <div key={msg.id} className={cn("flex flex-col", msg.senderId === user?.uid ? "items-end" : "items-start")}>
                                            <div className={cn(
                                                "max-w-[80%] rounded-2xl px-4 py-3 text-sm font-medium shadow-sm",
                                                msg.senderId === user?.uid ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-muted rounded-tl-none border"
                                            )}>
                                                {msg.text}
                                            </div>
                                            <span className="text-[8px] font-black uppercase text-muted-foreground mt-1 opacity-40">
                                                {msg.timestamp ? formatDistanceToNow(msg.timestamp.toDate(), { addSuffix: true }) : 'Syncing...'}
                                            </span>
                                        </div>
                                    ))}
                                    {isLoadingMessages && <div className="flex justify-center py-4"><Loader2 className="h-6 w-6 animate-spin opacity-20" /></div>}
                                </div>
                            </ScrollArea>
                        </CardContent>
                        <CardFooter className="bg-muted/10 border-t p-4">
                            <div className="flex w-full gap-3">
                                <Input 
                                    placeholder="Consult with our team..." 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                    className="h-12 bg-white rounded-xl shadow-inner border-border font-medium"
                                />
                                <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="h-12 px-6 shadow-lg shadow-primary/20 rounded-xl">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardFooter>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 opacity-30 grayscale text-center">
                        <MessageSquare className="h-24 w-24 mb-6" />
                        <h3 className="text-2xl font-black uppercase italic">Secure Messenger</h3>
                        <p className="max-w-xs text-sm font-bold uppercase tracking-widest mt-2">Select a thread to initialize corporate communications.</p>
                    </div>
                )}
            </Card>
        </div>
    );
}
