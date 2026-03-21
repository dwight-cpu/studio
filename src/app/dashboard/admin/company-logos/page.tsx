'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { useUser, useStorage, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Building, Image as ImageIcon, UploadCloud, Loader2, Trash2, ShieldAlert, CheckCircle2, AlertCircle, RefreshCcw, ShieldCheck, Link as LinkIcon, Sparkles, X, Search, PlusCircle } from 'lucide-react';
import { allGeneratedServices, slugify } from '@/lib/providers';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { ref, uploadBytes, deleteObject, getDownloadURL } from 'firebase/storage';
import { doc, setDoc, deleteDoc, serverTimestamp, collection } from 'firebase/firestore';
import { cn } from '@/lib/utils';
import { BrandIdentity } from '@/components/brand-identity';
import type { CompanyIdentity } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];

interface Provider {
    id: string;
    name: string;
    companyId: string;
    logoPath: string;
}

function ProviderIdentityManager({ provider }: { provider: Provider }) {
  const { user, profile, isUserLoading } = useUser();
  const storage = useStorage();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const companyDoc = useMemoFirebase(() => (firestore && provider.companyId) ? doc(firestore, 'companies', provider.companyId) : null, [firestore, provider.companyId]);
  const { data: identityData, isLoading: isIdentityLoading } = useDoc<CompanyIdentity>(companyDoc);

  const [isSyncing, setIsSyncing] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Hardened sync: Only update urlInput if the data explicitly arrives from Firestore.
   * Prevents inputs from being cleared during transient background refreshes.
   */
  useEffect(() => {
    if (identityData?.customLogoUrl) {
        setUrlInput(identityData.customLogoUrl);
    } else if (!isIdentityLoading && !identityData) {
        // Only clear if the doc definitively doesn't exist and we aren't currently waiting
        setUrlInput('');
    }
  }, [identityData, isIdentityLoading]);

  const isUserAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  const handleUrlUpdate = async () => {
    if (!firestore || !isUserAdmin) return;
    setIsSyncing(true);
    try {
        await setDoc(doc(firestore, 'companies', provider.companyId), {
            id: provider.companyId,
            name: provider.name,
            customLogoUrl: urlInput || null,
            updatedAt: serverTimestamp(),
        }, { merge: true });
        toast({ title: 'Identity Synced', description: `Visual reference for ${provider.name} updated.` });
    } catch (e: any) {
        toast({ variant: 'destructive', title: 'Update Failed', description: e.message });
    } finally {
        setIsSyncing(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !storage || !firestore || !isUserAdmin) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast({ variant: 'destructive', title: 'Invalid File', description: 'Please select an image file.' });
      return;
    }

    setIsSyncing(true);
    const storagePath = provider.logoPath;
    const storageRef = ref(storage, storagePath);

    try {
        await uploadBytes(storageRef, file, { contentType: file.type });
        const downloadUrl = await getDownloadURL(storageRef);
        
        await setDoc(doc(firestore, 'companies', provider.companyId), {
            id: provider.companyId,
            name: provider.name,
            customLogoUrl: downloadUrl,
            updatedAt: serverTimestamp(),
        }, { merge: true });

        setUrlInput(downloadUrl);
        toast({ title: 'Brand Asset Anchored', description: `${provider.name} logo synchronized.` });
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Upload Failed', description: error.message });
    } finally {
        setIsSyncing(false);
    }
  };

  const handleDelete = async () => {
      if (!firestore || !isUserAdmin) return;
      if (!confirm(`Permanently remove all custom branding for ${provider.name}?`)) return;

      setIsSyncing(true);
      try {
          await deleteDoc(doc(firestore, 'companies', provider.companyId));
          setUrlInput('');
          toast({ title: 'Identity Purged', description: `Standard defaults restored for ${provider.name}.` });
      } catch (error: any) {
          toast({ variant: 'destructive', title: 'Purge Failed', description: error.message });
      } finally {
          setIsSyncing(false);
      }
  };

  const isDisabled = isUserLoading || isSyncing || !isUserAdmin;

  return (
    <Card className="flex flex-col relative overflow-hidden bg-card/50 border-white/5 shadow-xl group">
      <CardHeader className="pb-4">
        <CardTitle className="text-sm font-black uppercase tracking-tight flex items-center justify-between gap-2">
            <span className="truncate">{provider.name}</span>
            {!isUserAdmin && !isUserLoading && <ShieldAlert className="h-4 w-4 text-destructive shrink-0" />}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative flex justify-center items-center py-6 bg-black/20 rounded-2xl border border-white/5 shadow-inner">
            {isIdentityLoading && !urlInput ? (
                <Loader2 className="h-6 w-6 animate-spin text-primary opacity-20" />
            ) : (
                <BrandIdentity 
                    name={provider.name} 
                    logoUrl={urlInput || undefined} 
                    size="md" 
                    className="h-20 w-32 shadow-2xl ring-1 ring-white/5" 
                />
            )}
        </div>
        
        <div className="space-y-3">
            <div className="flex items-center justify-between mb-1">
                <Label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <LinkIcon className="h-3 w-3" />
                    External Identity URL
                </Label>
                {urlInput && (
                    <button onClick={() => setUrlInput('')} className="text-[9px] font-bold text-destructive flex items-center gap-1 uppercase hover:underline">
                        <X className="h-2.5 w-2.5" /> Clear
                    </button>
                )}
            </div>
            <div className="flex gap-2">
                <Input 
                    value={urlInput} 
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Paste image address (e.g. from LinkedIn)..."
                    className="h-10 text-xs bg-muted/20 border-none ring-1 ring-white/10"
                    disabled={isDisabled}
                />
                <Button variant="secondary" size="icon" className="h-10 w-10 shrink-0" onClick={handleUrlUpdate} disabled={isDisabled}>
                    {isSyncing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                </Button>
            </div>
            <div className="flex justify-center">
                <a 
                    href={`https://www.google.com/search?q=${encodeURIComponent(provider.name + ' logo png transparent')}&tbm=isch`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[9px] font-bold text-primary flex items-center gap-1 uppercase hover:underline"
                >
                    <Search className="h-2.5 w-2.5" /> Find high-res asset
                </a>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-2 border-t border-white/5 mt-auto bg-muted/5">
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept={ALLOWED_TYPES.join(',')} />
            <Button onClick={() => fileInputRef.current?.click()} disabled={isDisabled} variant="ghost" size="sm" className="flex-1 font-black uppercase tracking-widest text-[9px] h-10">
                <UploadCloud className="mr-2 h-3.5 w-3.5" />
                Upload Asset
            </Button>
            <Button onClick={handleDelete} disabled={!urlInput || isDisabled} variant="ghost" size="icon" className="h-10 w-10 text-destructive hover:bg-destructive/10">
                <Trash2 className="h-4 w-4" />
            </Button>
      </CardFooter>
    </Card>
  )
}

export default function CompanyLogosPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const firestore = useFirestore();
    const [isVerifying, setIsVerifying] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newCompanyName, setNewCompanyName] = useState('');

    // Fetch dynamic categories to ensure manually added companies propagate here
    const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
    const { data: dynamicTaxonomy } = useCollection<{ name: string, companies: string | string[] }>(dynamicTaxonomyQuery);

    /**
     * Reconciles static providers with dynamic ones from Firestore.
     * This ensures that any company added via the Taxonomy Manager is available for branding.
     */
    const combinedProviders = useMemo(() => {
        const providerMap = new Map<string, Provider>();

        // 1. Process static hardcoded services
        allGeneratedServices.forEach(s => {
            if (!providerMap.has(s.seller.name)) {
                providerMap.set(s.seller.name, {
                    id: s.seller.id,
                    name: s.seller.name,
                    companyId: slugify(s.seller.name),
                    logoPath: `companies/${slugify(s.seller.name)}/logo.png`
                });
            }
        });

        // 2. Process dynamically added companies from taxonomy
        dynamicTaxonomy?.forEach(cat => {
            const companyList = Array.isArray(cat.companies) 
                ? cat.companies 
                : cat.companies.split(',').map(c => c.trim()).filter(c => c.length > 0);
            
            companyList.forEach(companyName => {
                if (!providerMap.has(companyName)) {
                    providerMap.set(companyName, {
                        id: `dynamic-user-${slugify(companyName)}`,
                        name: companyName,
                        companyId: slugify(companyName),
                        logoPath: `companies/${slugify(companyName)}/logo.png`
                    });
                }
            });
        });

        let list = Array.from(providerMap.values()).sort((a, b) => a.name.localeCompare(b.name));
        
        if (searchTerm) {
            const s = searchTerm.toLowerCase();
            list = list.filter(p => p.name.toLowerCase().includes(s));
        }

        return list;
    }, [dynamicTaxonomy, searchTerm]);

    const handleVerifySession = async () => {
        if (!user) return;
        setIsVerifying(true);
        try {
            await user.getIdToken(true);
            toast({ title: "Session Verified", description: "Identity registry synced successfully." });
        } catch (e) {
            toast({ variant: 'destructive', title: "Verification Failed" });
        }
        setIsVerifying(false);
    }

    const handleAddManualIdentity = async () => {
        if (!newCompanyName.trim() || !firestore) return;
        const id = slugify(newCompanyName);
        const docRef = doc(firestore, 'companies', id);
        
        try {
            await setDoc(docRef, { id, name: newCompanyName, updatedAt: serverTimestamp() }, { merge: true });
            toast({ title: 'Identity Created', description: `Registered ${newCompanyName} in the ecosystem ledger.` });
            setNewCompanyName('');
            setIsAddDialogOpen(false);
        } catch (e) {
            toast({ variant: 'destructive', title: 'Creation Failed' });
        }
    }

    return (
        <div className="space-y-10 pb-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-2xl shadow-inner border border-primary/20">
                        <Building className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none mb-1">Identity Hub</h1>
                        <p className="text-muted-foreground text-sm font-semibold tracking-wide">
                            Centralized management of ecosystem partner branding and visual assets.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                        <Input 
                            placeholder="Filter registry..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 h-11 w-full md:w-64 bg-white shadow-sm font-bold uppercase text-[10px] tracking-widest"
                        />
                    </div>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(true)} className="font-black uppercase tracking-widest text-[10px] h-11 px-6 border-primary/20 bg-primary/5 text-primary">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Identity
                    </Button>
                    <Button variant="outline" onClick={handleVerifySession} disabled={isVerifying} className="hidden sm:flex font-black uppercase tracking-widest text-[10px] h-11 px-6 border-primary/20 bg-primary/5 text-primary">
                        {isVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                        Sync Session
                    </Button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                {combinedProviders.map(provider => (
                    <ProviderIdentityManager key={provider.name} provider={provider} />
                ))}
                {combinedProviders.length === 0 && (
                    <div className="col-span-full py-24 text-center opacity-30 italic uppercase font-black tracking-widest">
                        Zero matches in identity registry
                    </div>
                )}
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogContent className="max-w-md rounded-[2rem]">
                    <DialogHeader>
                        <DialogTitle className="uppercase italic font-black text-xl">Register Manual Identity</DialogTitle>
                        <DialogDescription className="text-[10px] font-bold uppercase tracking-widest">
                            Create a placeholder in the ledger for a company not yet in the service catalog.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Company Legal Name</Label>
                            <Input 
                                placeholder="e.g. Acme Corporation" 
                                value={newCompanyName} 
                                onChange={(e) => setNewCompanyName(e.target.value)}
                                className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-bold"
                            />
                        </div>
                        <DialogFooter className="pt-4">
                            <Button onClick={handleAddManualIdentity} disabled={!newCompanyName.trim()} className="w-full h-12 font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20">
                                Register Identity intent
                            </Button>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
