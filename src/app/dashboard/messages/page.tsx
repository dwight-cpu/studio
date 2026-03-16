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
import { useToast } from '@/hooks/use-toast';
import type { Conversation, Message, CompanyIdentity } from '@/lib/types';
import { BrandIdentity } from '@/components/brand-identity';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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

    // Fetch all company identities for lookup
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

    // Handle initial conversation creation from URL
    useEffect(() => {
        const recipientId = searchParams.get('recipient');
        if (recipientId && firestore && user && !isLoadingConvos) {
            const conversationId = [user.uid, recipientId].sort().join('_');
            const convoRef = doc(firestore, 'conversations', conversationId);
            setDoc(convoRef, {
                id: conversationId,
                participants: [user.uid, recipientId],
                participantNames: {
                    [user.uid]: user.displayName || 'Marketplace User',
                    [recipientId]: searchParams.get('name') || 'Letnix Partner'
                },
                updatedAt: serverTimestamp(),
                lastMessage: 'Consultation initialized'
            }, { merge: true });
            setSelectedConversationId(conversationId);
            setMobileView('chat');
        }
    }, [searchParams, firestore, user, isLoadingConvos]);

    const filteredConversations = useMemo(() => {
        if (!conversations) return [];
        return conversations.filter(c => {
            const otherId = c.participants.find(p => p !== user?.uid);
            const otherName = c.participantNames?.[otherId!] || 'User';
            return otherName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                   c.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [conversations, searchTerm, user]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !selectedConversationId || !firestore || !user) return;

        let senderId = user.uid;
        let senderDisplayName = user.displayName;
        let isSupport = false;
        let isProviderProxy = false;

        if (isAdmin) {
            if (adminPersona === 'support') {
                senderId = 'system_support';
                senderDisplayName = 'Letnix Support';
                isSupport = true;
            } else if (adminPersona === 'provider') {
                const otherId = selectedConvo?.participants.find(p => p !== user.uid);
                senderId = otherId || user.uid;
                senderDisplayName = selectedConvo?.participantNames?.[senderId] || 'Partner';
                isProviderProxy = true;
            }
        }

        const messageData = {
            senderId,
            senderDisplayName,
            text: newMessage,
            timestamp: serverTimestamp(),
            isSupport,
            isProviderProxy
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
    const otherCompanyId = otherId?.startsWith('user-') ? otherId.replace('user-', '') : otherId;
    const otherLogo = otherCompanyId ? identityMap.get(otherCompanyId) : null;

    return (
        <div className="flex flex-col h-[calc(100vh-180px)] max-w-6xl mx-auto gap-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full overflow-hidden">
                {/* Sidebar */}
                <Card className={cn(
                    "md:col-span-4 border-none shadow-2xl bg-card/30 flex flex-col overflow-hidden rounded-[2rem]",
                    mobileView === 'chat' ? "hidden md:flex" : "flex"
                )}>
                    <CardHeader className="bg-muted/30 p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2.5 rounded-2xl">
                                <MessageSquare className="h-5 w-5 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-black uppercase italic tracking-tight">Registry</CardTitle>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground opacity-40" />
                            <Input 
                                placeholder="Filter threads..." 
                                className="pl-10 h-11 bg-white border-none ring-1 ring-border rounded-xl text-xs font-bold uppercase tracking-widest"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </CardHeader>
                    <ScrollArea className="flex-1">
                        <div className="p-3 space-y-2">
                            {filteredConversations.map(convo => {
                                const pId = convo.participants.find(p => p !== user?.uid) || user?.uid;
                                const pName = convo.participantNames?.[pId!] || 'User';
                                const cId = pId?.startsWith('user-') ? pId.replace('user-', '') : pId;
                                const cLogo = cId ? identityMap.get(cId) : null;
                                const isActive = selectedConversationId === convo.id;

                                return (
                                    <button
                                        key={convo.id}
                                        onClick={() => { setSelectedConversationId(convo.id); setMobileView('chat'); }}
                                        className={cn(
                                            "w-full text-left p-4 rounded-2xl transition-all group relative",
                                            isActive ? "bg-primary shadow-xl ring-4 ring-primary/10" : "hover:bg-primary/5"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <BrandIdentity 
                                                name={pName} 
                                                logoUrl={cLogo || undefined} 
                                                size="xs" 
                                                className={cn("h-10 w-10 border-2", isActive ? "border-white/20" : "border-background")} 
                                            />
                                            <div className="min-w-0 flex-1">
                                                <p className={cn("text-xs font-black uppercase truncate", isActive ? "text-white" : "text-foreground")}>{pName}</p>
                                                <p className={cn("text-[10px] truncate italic mt-0.5", isActive ? "text-white/60" : "text-muted-foreground")}>{convo.lastMessage}</p>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                            {(!filteredConversations.length) && (
                                <div className="py-12 text-center opacity-20">
                                    <Search className="h-12 w-12 mx-auto mb-3" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Zero Matches</p>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </Card>

                {/* Chat Area */}
                <Card className={cn(
                    "md:col-span-8 border-none shadow-2xl bg-card flex flex-col overflow-hidden rounded-[2rem]",
                    mobileView === 'list' ? "hidden md:flex" : "flex"
                )}>
                    {selectedConversationId ? (
                        <>
                            <CardHeader className="bg-muted/10 border-b p-6 flex flex-row items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileView('list')}>
                                        <ArrowLeft className="h-5 w-5" />
                                    </Button>
                                    <BrandIdentity name={otherName} logoUrl={otherLogo || undefined} size="sm" className="h-12 w-12 rounded-xl shadow-lg border-2 border-background" />
                                    <div>
                                        <CardTitle className="text-base font-black uppercase italic tracking-tight">{otherName}</CardTitle>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                            </span>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Secure Session Active</p>
                                        </div>
                                    </div>
                                </div>
                                {isAdmin && <Badge variant="outline" className="text-[10px] font-black uppercase border-primary/20 bg-primary/5 text-primary px-4 h-8">Admin Node</Badge>}
                            </CardHeader>
                            <CardContent className="flex-1 p-6 overflow-hidden bg-white/50 backdrop-blur-sm">
                                <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                                    <div className="space-y-8">
                                        {messages?.map((msg, i) => {
                                            const isMe = msg.senderId === user?.uid;
                                            const isSupport = msg.senderId === 'system_support';
                                            const isProxy = msg.isProviderProxy;
                                            
                                            return (
                                                <div key={msg.id} className={cn("flex flex-col", isMe ? "items-end" : "items-start")}>
                                                    <div className={cn("flex items-end gap-3", isMe ? "flex-row-reverse" : "flex-row")}>
                                                        <div className="shrink-0 mb-1">
                                                            {isSupport ? (
                                                                <div className="bg-primary p-2 rounded-full shadow-lg"><Bot className="h-4 w-4 text-white" /></div>
                                                            ) : isMe ? (
                                                                <Avatar className="h-8 w-8 border-2 border-primary shadow-sm"><AvatarImage src={user.photoURL || ''} /><AvatarFallback className="font-bold text-[10px]">{user.displayName?.[0]}</AvatarFallback></Avatar>
                                                            ) : (
                                                                <BrandIdentity name={otherName} logoUrl={otherLogo || undefined} size="xs" className="h-8 w-8 rounded-full border shadow-sm" />
                                                            )}
                                                        </div>
                                                        <div className={cn(
                                                            "max-w-[80%] rounded-[1.5rem] px-5 py-3 text-sm font-medium shadow-xl border-2",
                                                            isMe ? "bg-primary text-white border-primary rounded-br-none" : "bg-card border-white/10 rounded-bl-none",
                                                            isSupport ? "bg-indigo-600 text-white border-indigo-500" : ""
                                                        )}>
                                                            <p className="leading-relaxed">{msg.text}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-2 px-1">
                                                        <span className="text-[8px] font-black uppercase text-muted-foreground/40 tracking-widest">
                                                            {msg.timestamp ? formatDistanceToNow(msg.timestamp.toDate(), { addSuffix: true }) : 'Hydrating...'}
                                                        </span>
                                                        {isProxy && <Badge variant="secondary" className="text-[7px] font-black uppercase h-4 px-1.5 opacity-40">Proxy Dispatch</Badge>}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {isLoadingMessages && <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary opacity-20" /></div>}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                            <CardFooter className="bg-muted/10 border-t p-6 flex flex-col gap-4">
                                {isAdmin && (
                                    <div className="flex items-center gap-4 w-full">
                                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Admin Persona:</p>
                                        <div className="flex gap-2">
                                            {[
                                                { id: 'self', label: 'My Identity', icon: User },
                                                { id: 'support', label: 'Letnix Support', icon: Bot },
                                                { id: 'provider', label: `Proxy: ${otherName}`, icon: UserCheck }
                                            ].map(p => (
                                                <button 
                                                    key={p.id}
                                                    onClick={() => setAdminPersona(p.id as any)}
                                                    className={cn(
                                                        "h-8 px-3 rounded-lg flex items-center gap-2 text-[9px] font-black uppercase tracking-widest transition-all border",
                                                        adminPersona === p.id ? "bg-primary text-white border-primary shadow-lg" : "bg-white text-muted-foreground border-border hover:bg-muted"
                                                    )}
                                                >
                                                    <p.icon className="h-3 w-3" /> {p.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                <div className="flex w-full gap-4">
                                    <Input 
                                        placeholder="Consult with our team..." 
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                        className="h-14 bg-white rounded-2xl shadow-inner border-border text-base font-medium px-6 focus-visible:ring-primary"
                                    />
                                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="h-14 w-14 rounded-2xl shadow-2xl shadow-primary/20">
                                        <Send className="h-5 w-5" />
                                    </Button>
                                </div>
                            </CardFooter>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8">
                            <div className="bg-primary/10 p-12 rounded-[3rem] ring-8 ring-primary/5">
                                <MessageSquare className="h-24 w-24 text-primary opacity-20" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-3xl font-black uppercase italic tracking-tighter text-foreground/40">Secure Messenger</h3>
                                <p className="max-w-xs text-sm font-bold uppercase tracking-widest text-muted-foreground/60">Initialize a technical thread to begin corporate consultation.</p>
                            </div>
                            <Button asChild variant="outline" className="h-12 px-8 font-black uppercase tracking-widest text-[10px] border-2">
                                <Link href="/commerce">Browse Verified Partners</Link>
                            </Button>
                        </div>
                    )}
                </Card>
            </div>
            <div className="py-4 flex justify-center opacity-40">
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-3">
                    <Database className="h-3 w-3" /> Letnix Secure Messenger v2.4 Protocol Active
                </p>
            </div>
        </div>
    );
}
