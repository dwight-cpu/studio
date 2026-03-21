'use client';

import { useState, useEffect, useRef, useTransition, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase, useMetadata } from '@/firebase';
import { collection, query, orderBy, addDoc, serverTimestamp, where, doc, setDoc, limit, updateDoc, getDocs } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Send, MessageSquare, Loader2, ArrowLeft, ArrowRight, Database, Plus, FileText, CheckCheck, Check, Sparkles, Monitor, ShieldCheck, Search, PlusCircle, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSearchParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import type { Conversation, Message, Document as TechnicalDoc, Service } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BrandIdentity } from '@/components/brand-identity';
import { generateSmartReplies } from '@/ai/flows/smart-replies-flow';
import { Badge } from '@/components/ui/badge';
import { allGeneratedServices, slugify } from '@/lib/providers';

export default function MessagesPage() {
    const { user, profile, isUserLoading } = useUser();
    const { companyIdentities } = useMetadata();
    const firestore = useFirestore();
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const router = useRouter();
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
    const [isDocDialogOpen, setIsDocDialogOpen] = useState(false);
    const [isNewConsultDialogOpen, setIsNewConsultDialogOpen] = useState(false);
    const [consultSearch, setConsultSearch] = useState('');
    const [smartReplies, setSmartReplies] = useState<string[]>([]);
    const [isGeneratingReplies, startRepliesTransition] = useTransition();
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const isAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

    // Map custom identities for high-fidelity logo resolution
    const identityMap = useMemo(() => {
        const map = new Map<string, string>();
        companyIdentities?.forEach(id => {
            if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
        });
        return map;
    }, [companyIdentities]);

    // Filtered services for the internal consult dialog
    const filteredServicesForConsult = useMemo(() => {
        if (!consultSearch) return allGeneratedServices.slice(0, 15);
        const s = consultSearch.toLowerCase();
        return allGeneratedServices.filter(svc => 
            svc.title.toLowerCase().includes(s) || 
            svc.seller.name.toLowerCase().includes(s) ||
            svc.category.toLowerCase().includes(s)
        ).slice(0, 15);
    }, [consultSearch]);

    const configuratorCategories = useMemo(() => {
        return Array.from(new Set(allGeneratedServices.map(s => s.category))).sort().map(name => ({
            name,
            slug: slugify(name)
        }));
    }, []);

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

    // Contextual Initialization Logic
    useEffect(() => {
        const recipientId = searchParams.get('recipient');
        const serviceId = searchParams.get('serviceId');

        if (!firestore || !user || !recipientId) return;

        const initializeConversation = async () => {
            // Check if convo exists
            const convosRef = collection(firestore, 'conversations');
            const q = query(convosRef, where('participants', 'array-contains', user.uid));
            const snap = await getDocs(q);
            
            const existing = snap.docs.find(d => {
                const data = d.data() as Conversation;
                return data.participants.includes(recipientId);
            });

            if (existing) {
                setSelectedConversationId(existing.id);
                setMobileView('chat');
            } else {
                // Create new thread with metadata
                const service = allGeneratedServices.find(s => s.id === serviceId);
                const newConvoId = [user.uid, recipientId].sort().join('-');
                const partnerName = service?.seller.name || 'Ecosystem Partner';
                
                const newConvo: Conversation = {
                    id: newConvoId,
                    participants: [user.uid, recipientId],
                    participantNames: {
                        [user.uid]: user.displayName || 'Buyer',
                        [recipientId]: partnerName
                    },
                    lastMessage: 'Initial technical inquiry',
                    updatedAt: serverTimestamp(),
                    context: {
                        category: service?.category || 'Strategic Consultation',
                        serviceId: serviceId || undefined,
                        serviceTitle: service?.title,
                        providerLogo: service?.logoUrl
                    }
                };

                try {
                    await setDoc(doc(firestore, 'conversations', newConvoId), newConvo);
                    setSelectedConversationId(newConvoId);
                    setMobileView('chat');
                    toast({ title: 'Thread Anchored', description: 'Consultation initialized.' });
                } catch (e) {
                    console.error("Failed to initialize conversation", e);
                }
            }
        };

        initializeConversation();
    }, [searchParams, firestore, user, toast]);

    // Fetch messages for selected conversation
    const messagesQuery = useMemoFirebase(() => {
        if (!firestore || !selectedConversationId) return null;
        return query(
            collection(firestore, 'conversations', selectedConversationId, 'messages'),
            orderBy('timestamp', 'asc')
        );
    }, [firestore, selectedConversationId]);

    const { data: messages } = useCollection<Message>(messagesQuery);

    // Fetch user documents for anchoring
    const docsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return collection(firestore, 'users', user.uid, 'documents');
    }, [firestore, user]);
    const { data: technicalDocs } = useCollection<TechnicalDoc>(docsQuery);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
        
        if (messages && messages.length > 0 && selectedConversationId && firestore && user) {
            const lastMsg = messages[messages.length - 1];
            if (lastMsg.senderId !== user.uid && !lastMsg.isRead) {
                const msgRef = doc(firestore, 'conversations', selectedConversationId, 'messages', lastMsg.id);
                updateDoc(msgRef, { isRead: true });
            }

            if (lastMsg.senderId !== user.uid) {
                const currentConvo = conversations?.find(c => c.id === selectedConversationId);
                startRepliesTransition(async () => {
                    try {
                        const result = await generateSmartReplies({
                            lastMessage: lastMsg.text,
                            category: currentConvo?.context?.category,
                            role: profile?.role
                        });
                        setSmartReplies(result.suggestions);
                    } catch (e) {
                        console.warn("Smart replies generation failed");
                    }
                });
            } else {
                setSmartReplies([]);
            }
        }
    }, [messages, selectedConversationId, firestore, user, conversations, profile?.role]);

    const handleSendMessage = async (text: string = newMessage, file?: any) => {
        const messageText = text || newMessage;
        if (!messageText.trim() && !file) return;
        if (!selectedConversationId || !firestore || !user) return;

        const messageData = {
            senderId: user.uid,
            senderDisplayName: user.displayName,
            text: messageText,
            timestamp: serverTimestamp(),
            isRead: false,
            ...(file && { fileAttachment: file })
        };

        try {
            await addDoc(collection(firestore, 'conversations', selectedConversationId, 'messages'), messageData);
            await setDoc(doc(firestore, 'conversations', selectedConversationId), {
                lastMessage: file ? `[Shared File: ${file.name}]` : messageText,
                updatedAt: serverTimestamp()
            }, { merge: true });
            setNewMessage('');
            setSmartReplies([]);
        } catch (e) {
            toast({ variant: 'destructive', title: 'Send Failed' });
        }
    };

    const handleAnchorDoc = (doc: TechnicalDoc) => {
        handleSendMessage(`Shared technical document: ${doc.originalName}`, {
            id: doc.id,
            name: doc.originalName,
            url: doc.downloadURL,
            type: doc.contentType
        });
        setIsDocDialogOpen(false);
        toast({ title: 'Document Anchored', description: 'Technical asset registered to conversation thread.' });
    };

    const handleStartConsultFromDialog = (service: Service) => {
        router.push(`/dashboard/messages?recipient=${service.seller.id}&serviceId=${service.id}`);
        setIsNewConsultDialogOpen(false);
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
                {/* Conversation List */}
                <Card className={cn("md:col-span-4 border-none shadow-2xl bg-card/30 flex flex-col overflow-hidden rounded-[2rem]", mobileView === 'chat' ? "hidden md:flex" : "flex")}>
                    <CardHeader className="bg-muted/30 p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/10 p-2.5 rounded-2xl"><MessageSquare className="h-5 w-5 text-primary" /></div>
                                <CardTitle className="text-lg font-black uppercase italic tracking-tight">Registry</CardTitle>
                            </div>
                            <div className="flex items-center gap-2">
                                <Dialog open={isNewConsultDialogOpen} onOpenChange={setIsNewConsultDialogOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10 text-primary transition-all">
                                            <PlusCircle className="h-5 w-5" />
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-2xl rounded-[2.5rem] border-none shadow-2xl overflow-hidden p-0">
                                        <div className="bg-primary/10 p-8 border-b border-white/5">
                                            <DialogHeader>
                                                <DialogTitle className="text-2xl font-black uppercase italic tracking-tight flex items-center gap-3">
                                                    <Sparkles className="h-6 w-6 text-primary" />
                                                    Initialize Consultation
                                                </DialogTitle>
                                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 mt-1">Select a verified partner to begin technical discovery.</p>
                                            </DialogHeader>
                                            <div className="relative mt-6">
                                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                                                <Input 
                                                    placeholder="Search providers or technology domains..." 
                                                    className="h-12 pl-11 bg-white border-none shadow-inner text-sm font-bold rounded-xl"
                                                    value={consultSearch}
                                                    onChange={(e) => setConsultSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <ScrollArea className="h-[400px] bg-card p-6">
                                            <div className="grid gap-3">
                                                {filteredServicesForConsult.map(svc => (
                                                    <button 
                                                        key={svc.id} 
                                                        onClick={() => handleStartConsultFromDialog(svc)}
                                                        className="flex items-center gap-4 p-4 rounded-2xl bg-muted/20 border border-transparent hover:border-primary/20 hover:bg-primary/5 transition-all text-left group"
                                                    >
                                                        <BrandIdentity 
                                                            name={svc.seller.name} 
                                                            logoUrl={identityMap.get(slugify(svc.seller.name)) || svc.logoUrl} 
                                                            size="xs" 
                                                            className="h-10 w-14 rounded-lg shadow-md shrink-0" 
                                                        />
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs font-black uppercase truncate group-hover:text-primary transition-colors">{svc.title}</p>
                                                            <p className="text-[9px] font-bold uppercase text-muted-foreground/60 tracking-widest mt-1">{svc.category} • {svc.seller.name}</p>
                                                        </div>
                                                        <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                                    </button>
                                                ))}
                                                {filteredServicesForConsult.length === 0 && (
                                                    <div className="py-12 text-center opacity-30">
                                                        <LayoutGrid className="h-12 w-12 mx-auto mb-4" />
                                                        <p className="text-xs font-bold uppercase tracking-widest italic">Zero Alignment in Registry</p>
                                                    </div>
                                                )}
                                            </div>
                                        </ScrollArea>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                    </CardHeader>
                    <ScrollArea className="flex-1">
                        <div className="p-3 space-y-2">
                            {conversations?.map(convo => {
                                const isActive = selectedConversationId === convo.id;
                                const partnerId = convo.participants.find(p => p !== user?.uid);
                                const partnerName = convo.participantNames?.[partnerId!] || 'System';
                                const providerLogo = identityMap.get(slugify(partnerName)) || convo.context?.providerLogo;
                                return (
                                    <button 
                                        key={convo.id} 
                                        onClick={() => { setSelectedConversationId(convo.id); setMobileView('chat'); }} 
                                        className={cn(
                                            "w-full text-left p-4 rounded-2xl transition-all group relative border-2", 
                                            isActive ? "bg-primary border-primary shadow-xl" : "bg-white/50 border-transparent hover:bg-white hover:border-primary/10"
                                        )}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="relative">
                                                {providerLogo ? (
                                                    <BrandIdentity name={partnerName} logoUrl={providerLogo} size="xs" className="h-8 w-8 rounded-full border-2 border-white shadow-sm shrink-0" />
                                                ) : (
                                                    <div className="h-8 w-8 rounded-full bg-muted border-2 border-white flex items-center justify-center font-bold text-[10px]">
                                                        {partnerName.substring(0, 1)}
                                                    </div>
                                                )}
                                                <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={cn("text-[11px] font-black uppercase truncate", isActive ? "text-white" : "text-foreground")}>{partnerName}</p>
                                                {convo.context?.category && (
                                                    <p className={cn("text-[10px] font-bold uppercase opacity-60 truncate", isActive ? "text-white" : "text-primary")}>{convo.context.category}</p>
                                                )}
                                            </div>
                                        </div>
                                        <p className={cn("text-[11px] font-bold truncate opacity-80", isActive ? "text-white" : "text-muted-foreground")}>{convo.lastMessage || "Identity Thread"}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </Card>

                {/* Active Chat Window */}
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={selectedConversationId || 'empty'}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className={cn("md:col-span-8 h-full flex", mobileView === 'list' ? "hidden md:flex" : "flex")}
                    >
                        <Card className="w-full h-full border-none shadow-2xl bg-card flex flex-col overflow-hidden rounded-[2rem]">
                            {selectedConversationId ? (
                                <>
                                    <CardHeader className="bg-muted/10 border-b p-6 flex flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-4 min-w-0">
                                            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileView('list')}><ArrowLeft className="h-5 w-5" /></Button>
                                            <div className="flex items-center gap-4 min-w-0">
                                                <BrandIdentity 
                                                    name={otherName} 
                                                    logoUrl={identityMap.get(slugify(otherName)) || selectedConvo?.context?.providerLogo} 
                                                    size="xs" 
                                                    className="h-10 w-14 rounded-lg shadow-md shrink-0" 
                                                />
                                                <div className="min-w-0">
                                                    <CardTitle className="text-base font-black uppercase italic tracking-tight flex items-center gap-2 truncate">
                                                        {selectedConvo?.context?.serviceTitle || otherName}
                                                        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse shrink-0" />
                                                    </CardTitle>
                                                    {selectedConvo?.context?.category && (
                                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] truncate">{selectedConvo.context.category}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <div className="hidden lg:block w-[200px]">
                                                <Select onValueChange={(slug) => router.push(`/configure/${slug}`)}>
                                                    <SelectTrigger className="h-10 px-4 gap-2 border-primary/20 bg-white hover:bg-muted font-black uppercase tracking-widest text-[9px] rounded-xl shadow-sm">
                                                        <SlidersHorizontal className="h-3 w-3 text-primary" />
                                                        <SelectValue placeholder="Launch Wizard" />
                                                    </SelectTrigger>
                                                    <SelectContent className="max-h-[300px]">
                                                        {configuratorCategories.map(({ name, slug }) => (
                                                            <SelectItem key={name} value={slug} className="text-[10px] font-black uppercase tracking-widest py-2">
                                                                {name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <Badge variant="outline" className="hidden sm:flex h-7 px-3 border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase gap-1.5 whitespace-nowrap">
                                                <ShieldCheck className="h-3.5 w-3.5" /> Encrypted
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    
                                    <CardContent className="flex-1 p-6 overflow-hidden bg-white/50 backdrop-blur-sm">
                                        <ScrollArea className="h-full pr-4" ref={scrollAreaRef} style={{ overscrollBehavior: 'contain' }}>
                                            <div className="space-y-10">
                                                {messages?.map((msg, idx) => {
                                                    const isOwn = msg.senderId === user?.uid;
                                                    const showReceipt = isOwn && idx === messages.length - 1;
                                                    return (
                                                        <div key={msg.id} className={cn("flex flex-col group", isOwn ? "items-end" : "items-start")}>
                                                            <div className={cn(
                                                                "max-w-[85%] rounded-[1.5rem] px-5 py-4 text-sm font-bold shadow-xl border-2 relative", 
                                                                isOwn ? "bg-primary text-primary-foreground border-primary" : "bg-card border-white/10"
                                                            )}>
                                                                {msg.fileAttachment ? (
                                                                    <div className="space-y-3">
                                                                        <div className="flex items-center gap-3 p-3 bg-black/10 rounded-xl border border-white/10">
                                                                            <div className="bg-white/20 p-2 rounded-lg"><FileText className="h-5 w-5" /></div>
                                                                            <div className="min-w-0 flex-1">
                                                                                <p className="text-xs font-black uppercase truncate">{msg.fileAttachment.name}</p>
                                                                                <p className="text-[10px] opacity-60 uppercase font-bold">{msg.fileAttachment.type.split('/')[1]}</p>
                                                                            </div>
                                                                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10" asChild>
                                                                                <a href={msg.fileAttachment.url} target="_blank" rel="noopener noreferrer"><Plus className="h-4 w-4 rotate-45" /></a>
                                                                            </Button>
                                                                        </div>
                                                                        <p className="italic text-xs opacity-80">{msg.text}</p>
                                                                    </div>
                                                                ) : (
                                                                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                                                )}
                                                                
                                                                <div className={cn("flex items-center gap-1.5 mt-2 opacity-40 group-hover:opacity-100 transition-opacity", isOwn ? "justify-end" : "justify-start")}>
                                                                    <span className="text-[10px] font-black uppercase tracking-widest">
                                                                        {msg.timestamp?.toDate ? new Date(msg.timestamp.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Syncing...'}
                                                                    </span>
                                                                    {showReceipt && (
                                                                        msg.isRead ? <CheckCheck className="h-3 w-3 text-white" /> : <Check className="h-3 w-3 text-white" />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </ScrollArea>
                                    </CardContent>

                                    <CardFooter className="bg-muted/10 border-t p-6 flex flex-col gap-4">
                                        <AnimatePresence>
                                            {(smartReplies.length > 0 || isGeneratingReplies) && (
                                                <motion.div 
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="flex flex-wrap gap-2 w-full"
                                                >
                                                    {isGeneratingReplies ? (
                                                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary/40 animate-pulse">
                                                            <Sparkles className="h-3 w-3" /> Consulting AI Assist...
                                                        </div>
                                                    ) : (
                                                        smartReplies.map((reply, i) => (
                                                            <Button 
                                                                key={i} 
                                                                variant="outline" 
                                                                size="sm" 
                                                                onClick={() => handleSendMessage(reply)}
                                                                className="h-9 px-4 border-primary/20 bg-white hover:bg-primary/5 text-[10px] font-black uppercase tracking-widest rounded-xl shadow-sm group"
                                                            >
                                                                <Sparkles className="mr-2 h-3 w-3 text-primary group-hover:scale-110 transition-transform" />
                                                                {reply}
                                                            </Button>
                                                        ))
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <div className="flex w-full gap-4 items-center">
                                            <Dialog open={isDocDialogOpen} onOpenChange={setIsDocDialogOpen}>
                                                <DialogTrigger asChild>
                                                    <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2 border-white shadow-lg bg-white shrink-0 hover:bg-muted group">
                                                        <Plus className="h-6 w-6 text-primary group-hover:rotate-90 transition-transform" />
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-md rounded-[2rem]">
                                                    <DialogHeader>
                                                        <DialogTitle className="uppercase italic font-black text-xl">Technical Portfolio</DialogTitle>
                                                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select a secure asset to anchor to this conversation.</p>
                                                    </DialogHeader>
                                                    <ScrollArea className="h-80 pr-4">
                                                        <div className="grid gap-3 pt-4">
                                                            {technicalDocs?.map(doc => (
                                                                <button 
                                                                    key={doc.id} 
                                                                    onClick={() => handleAnchorDoc(doc)}
                                                                    className="flex items-center gap-4 p-4 rounded-2xl bg-muted/20 border border-white/10 hover:border-primary/20 hover:bg-primary/5 transition-all text-left group"
                                                                >
                                                                    <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20"><FileText className="h-5 w-5 text-primary" /></div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <p className="text-xs font-black uppercase truncate">{doc.originalName}</p>
                                                                        <p className="text-[10px] opacity-60 font-bold uppercase">{doc.contentType.split('/')[1]}</p>
                                                                    </div>
                                                                </button>
                                                            ))}
                                                            {(!technicalDocs || technicalDocs.length === 0) && (
                                                                <div className="py-12 text-center opacity-20">
                                                                    <Database className="h-12 w-12 mx-auto mb-4" />
                                                                    <p className="text-xs font-bold uppercase italic">Portfolio Repository Empty</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </ScrollArea>
                                                </DialogContent>
                                            </Dialog>

                                            <Input 
                                                placeholder="Consult with our team..." 
                                                value={newMessage} 
                                                onChange={(e) => setNewMessage(e.target.value)} 
                                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} 
                                                className="h-14 bg-white border-2 border-white ring-1 ring-black/5 rounded-2xl shadow-inner text-base font-bold px-6 focus-visible:ring-primary" 
                                            />
                                            <Button onClick={() => handleSendMessage()} disabled={!newMessage.trim()} className="h-14 w-14 rounded-2xl shadow-2xl shadow-primary/20 shrink-0">
                                                <Send className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </CardFooter>
                                </>
                            ) : (
                                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-10">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                                        <Database className="h-32 w-32 text-primary opacity-20 relative z-10" />
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-4xl font-black uppercase italic tracking-tighter text-foreground/40">Secure Messenger</h3>
                                        <p className="text-xs font-black uppercase tracking-[0.4em] text-muted-foreground opacity-60">Initialize an enterprise thread to begin technical sync.</p>
                                    </div>
                                    <div className="flex flex-wrap justify-center gap-4">
                                        <Button variant="outline" className="h-12 px-10 border-primary/20 text-primary font-black uppercase tracking-widest text-[10px] rounded-xl" onClick={() => setMobileView('list')}>
                                            <Monitor className="mr-2 h-4 w-4" /> View Thread Registry
                                        </Button>
                                        <Button className="h-12 px-10 font-black uppercase tracking-widest text-[10px] rounded-xl shadow-xl shadow-primary/20" onClick={() => setIsNewConsultDialogOpen(true)}>
                                            <PlusCircle className="mr-2 h-4 w-4" /> New Consultation
                                        </Button>
                                        <div className="w-full max-w-[280px]">
                                            <Select onValueChange={(slug) => router.push(`/configure/${slug}`)}>
                                                <SelectTrigger className="h-12 px-6 gap-3 border-border bg-white hover:bg-muted font-black uppercase tracking-widest text-[10px] shadow-lg rounded-xl">
                                                    <SlidersHorizontal className="h-4 w-4 text-primary" />
                                                    <SelectValue placeholder="Launch Config Wizard" />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-[300px]">
                                                    {configuratorCategories.map(({ name, slug }) => (
                                                        <SelectItem key={name} value={slug} className="text-[10px] font-black uppercase tracking-widest py-2.5">
                                                            {name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </Card>
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="py-4 flex justify-center opacity-40"><p className="text-[11px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-3"><Database className="h-3 w-3" /> Letnix Secure Messenger v2.5</p></div>
        </div>
    );
}
