'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, addDoc, serverTimestamp, where, doc, setDoc, limit } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, MessageSquare, Loader2, Bot, ShieldCheck, Database, Search, ArrowLeft, User, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import type { Conversation, Message, CompanyIdentity } from '@/lib/types';
import { BrandIdentity } from '@/components/brand-identity';
import { Badge } from '@/components/ui/badge';

export default function MessagesPage() {
    const { user, profile, isUserLoading } = useUser();
    const firestore = useFirestore();
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
    const [adminPersona, setAdminPersona] = useState<'self' | 'support' | 'provider'>('self');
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

    // Page-level Identity lookup
    const identitiesQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'companies') : null), [firestore]);
    const { data: identities } = useCollection<CompanyIdentity>(identitiesQuery);

    const identityMap = useMemo(() => {
        const map = new Map<string, string>();
        identities?.forEach(id => {
            if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
        });
        return map;
    }, [identities]);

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

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !selectedConversationId || !firestore || !user) return;

        const messageData = {
            senderId: user.uid,
            senderDisplayName: user.displayName,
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
            toast({ variant: 'destructive', title: 'Send Failed' });
        }
    };

    if (isUserLoading) {
        return <div className="flex h-[80vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    const selectedConvo = conversations?.find(c => c.id === selectedConversationId);
    const otherId = selectedConvo?.participants.find(p => p !== user?.uid);
    const otherName = selectedConvo?.participantNames?.[otherId!] || 'Partner';

    return (
        <div className="flex flex-col h-[calc(100vh-180px)] max-w-6xl mx-auto gap-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full overflow-hidden">
                <Card className={cn("md:col-span-4 border-none shadow-2xl bg-card/30 flex flex-col overflow-hidden rounded-[2rem]", mobileView === 'chat' ? "hidden md:flex" : "flex")}>
                    <CardHeader className="bg-muted/30 p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2.5 rounded-2xl"><MessageSquare className="h-5 w-5 text-primary" /></div>
                            <CardTitle className="text-lg font-black uppercase italic tracking-tight">Registry</CardTitle>
                        </div>
                    </CardHeader>
                    <ScrollArea className="flex-1">
                        <div className="p-3 space-y-2">
                            {conversations?.map(convo => {
                                const isActive = selectedConversationId === convo.id;
                                return (
                                    <button key={convo.id} onClick={() => { setSelectedConversationId(convo.id); setMobileView('chat'); }} className={cn("w-full text-left p-4 rounded-2xl transition-all group relative", isActive ? "bg-primary shadow-xl" : "hover:bg-primary/5")}>
                                        <p className={cn("text-[11px] font-black uppercase truncate", isActive ? "text-white" : "text-foreground")}>{convo.lastMessage}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </Card>

                <Card className={cn("md:col-span-8 border-none shadow-2xl bg-card flex flex-col overflow-hidden rounded-[2rem]", mobileView === 'list' ? "hidden md:flex" : "flex")}>
                    {selectedConversationId ? (
                        <>
                            <CardHeader className="bg-muted/10 border-b p-6 flex flex-row items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileView('list')}><ArrowLeft className="h-5 w-5" /></Button>
                                    <div><CardTitle className="text-base font-black uppercase italic tracking-tight">{otherName}</CardTitle></div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 p-6 overflow-hidden bg-white/50 backdrop-blur-sm">
                                <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                                    <div className="space-y-8">
                                        {messages?.map((msg) => (
                                            <div key={msg.id} className={cn("flex flex-col", msg.senderId === user?.uid ? "items-end" : "items-start")}>
                                                <div className="max-w-[80%] rounded-[1.5rem] px-5 py-3 text-sm font-bold shadow-xl border-2 bg-card">
                                                    <p>{msg.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                            <CardFooter className="bg-muted/10 border-t p-6">
                                <div className="flex w-full gap-4">
                                    <Input placeholder="Consult with our team..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} className="h-14 bg-white rounded-2xl shadow-inner text-base font-bold px-6" />
                                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="h-14 w-14 rounded-2xl shadow-2xl shadow-primary/20"><Send className="h-5 w-5" /></Button>
                                </div>
                            </CardFooter>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8">
                            <MessageSquare className="h-24 w-24 text-primary opacity-20" />
                            <h3 className="text-3xl font-black uppercase italic tracking-tighter text-foreground/40">Secure Messenger</h3>
                        </div>
                    )}
                </Card>
            </div>
            <div className="py-4 flex justify-center opacity-40"><p className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-3"><Database className="h-3 w-3" /> Letnix Secure Messenger v2.4</p></div>
        </div>
    );
}
