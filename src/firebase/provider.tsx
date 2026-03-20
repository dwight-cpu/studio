
'use client';

import React, { DependencyList, createContext, useContext, ReactNode, useMemo, useState, useEffect } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore, doc, getDoc, collection, onSnapshot } from 'firebase/firestore';
import { type Storage } from 'firebase/storage';
import { Auth, User, onIdTokenChanged } from 'firebase/auth';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener'
import type { UserProfile, NavigationItem, CompanyIdentity } from '@/lib/types';

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp?: FirebaseApp | null;
  firestore?: Firestore | null;
  auth?: Auth | null;
  storage?: Storage | null;
}

interface UserAuthState {
  user: User | null;
  profile: UserProfile | null;
  isUserLoading: boolean;
  userError: Error | null;
}

interface EcosystemMetadata {
  navigationItems: NavigationItem[];
  companyIdentities: CompanyIdentity[];
  dynamicCategories: any[];
  isMetadataLoading: boolean;
}

export interface FirebaseContextState extends UserAuthState, EcosystemMetadata {
  areServicesAvailable: boolean;
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  auth: Auth | null;
  storage: Storage | null;
}

export interface FirebaseServicesAndUser extends FirebaseContextState {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
  storage: Storage;
}

export const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({
  children,
  firebaseApp,
  firestore,
  auth,
  storage,
}) => {
  const [userAuthState, setUserAuthState] = useState<UserAuthState>({
    user: null,
    profile: null,
    isUserLoading: true,
    userError: null,
  });

  const [metadata, setMetadata] = useState<EcosystemMetadata>({
    navigationItems: [],
    companyIdentities: [],
    dynamicCategories: [],
    isMetadataLoading: true,
  });

  // 1. Unified User Identity Sync
  useEffect(() => {
    if (!auth || !firestore) return;

    const unsubscribe = onIdTokenChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(firestore, 'users', firebaseUser.uid);
        try {
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            setUserAuthState({ user: firebaseUser, profile: docSnap.data() as UserProfile, isUserLoading: false, userError: null });
          } else {
            setUserAuthState({ user: firebaseUser, profile: null, isUserLoading: false, userError: null });
          }
        } catch (error) {
           setUserAuthState(prev => ({ ...prev, user: firebaseUser, isUserLoading: false, userError: error as Error }));
        }
      } else {
        setUserAuthState({ user: null, profile: null, isUserLoading: false, userError: null });
      }
    });
    return () => unsubscribe();
  }, [auth, firestore]);

  // 2. Global Ecosystem Metadata Singleton
  useEffect(() => {
    if (!firestore) return;

    // Fetch Nav, Categories, and Branding in parallel listeners
    // We perform navigation filtering and sorting on the client side to avoid index requirements
    const navUnsub = onSnapshot(collection(firestore, 'navigationMenu'), (snap) => {
        const items = snap.docs
            .map(d => ({ ...d.data(), id: d.id } as NavigationItem))
            .filter(item => item.isActive !== false) // Default to active if missing, but filter explicit false
            .sort((a, b) => (a.order || 0) - (b.order || 0));
        
        setMetadata(prev => ({ ...prev, navigationItems: items }));
    });

    const categoriesUnsub = onSnapshot(collection(firestore, 'dynamicCategories'), (snap) => {
        setMetadata(prev => ({ ...prev, dynamicCategories: snap.docs.map(d => ({ ...d.data(), id: d.id })) }));
    });

    const brandingUnsub = onSnapshot(collection(firestore, 'companies'), (snap) => {
        setMetadata(prev => ({ 
            ...prev, 
            companyIdentities: snap.docs.map(d => ({ ...d.data(), id: d.id })) as CompanyIdentity[],
            isMetadataLoading: false 
        }));
    });

    return () => {
        navUnsub();
        categoriesUnsub();
        brandingUnsub();
    };
  }, [firestore]);

  const contextValue = useMemo((): FirebaseContextState => {
    const servicesAvailable = !!(firebaseApp && firestore && auth && storage);
    return {
      areServicesAvailable: servicesAvailable,
      firebaseApp: firebaseApp ?? null,
      firestore: firestore ?? null,
      auth: auth ?? null,
      storage: storage ?? null,
      ...userAuthState,
      ...metadata,
    };
  }, [firebaseApp, firestore, auth, storage, userAuthState, metadata]);

  return (
    <FirebaseContext.Provider value={contextValue}>
      <FirebaseErrorListener />
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = (): FirebaseServicesAndUser => {
  const context = useContext(FirebaseContext);
  if (context === undefined) throw new Error('useFirebase must be used within a FirebaseProvider.');
  if (!context.areServicesAvailable || !context.firebaseApp || !context.firestore || !context.auth || !context.storage) {
    throw new Error('Firebase core services not available.');
  }
  return context as FirebaseServicesAndUser;
};

export const useAuth = (): Auth | null => useContext(FirebaseContext)?.auth ?? null;
export const useFirestore = (): Firestore | null => useContext(FirebaseContext)?.firestore ?? null;
export const useFirebaseApp = (): FirebaseApp | null => useContext(FirebaseContext)?.firebaseApp ?? null;
export const useStorage = (): Storage | null => useContext(FirebaseContext)?.storage ?? null;

export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}

export const useUser = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) return { user: null, profile: null, isUserLoading: true, userError: null };
  const { user, profile, isUserLoading, userError } = context;
  return { user, profile, isUserLoading, userError };
};

export const useMetadata = () => {
    const context = useContext(FirebaseContext);
    if (context === undefined) return { navigationItems: [], companyIdentities: [], dynamicCategories: [], isMetadataLoading: true };
    const { navigationItems, companyIdentities, dynamicCategories, isMetadataLoading } = context;
    return { navigationItems, companyIdentities, dynamicCategories, isMetadataLoading };
}
