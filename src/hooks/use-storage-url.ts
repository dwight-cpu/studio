'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/firebase';
import { ref, getDownloadURL, StorageError } from 'firebase/storage';

interface StorageUrlResult {
  url: string | null;
  isLoading: boolean;
  error: StorageError | Error | null;
}

/**
 * A resilient hook to fetch download URLs from Firebase Storage.
 * Designed to handle missing files (404s) and service delays without hanging the UI.
 * Hardened with a longer 10s timeout for stability.
 */
export function useStorageUrl(storagePath: string | null | undefined): StorageUrlResult {
  const storage = useStorage();
  const [state, setState] = useState<StorageUrlResult>(() => {
    if (!storagePath) return { url: null, isLoading: false, error: null };
    if (storagePath.startsWith('http') || storagePath.startsWith('data:')) {
        return { url: storagePath, isLoading: false, error: null };
    }
    return { url: null, isLoading: !!storagePath, error: null };
  });

  useEffect(() => {
    let isMounted = true;

    if (!storagePath || storagePath.startsWith('http') || storagePath.startsWith('data:')) {
      return;
    }
    
    if (!storage) {
      return;
    }

    const storageRef = ref(storage, storagePath);
    
    // Safety failsafe: If Storage is slow, don't let it block the fallback UI forever.
    // Increased to 10s for higher reliability.
    const timeoutId = setTimeout(() => {
      if (isMounted && state.isLoading) {
        setState({ url: null, isLoading: false, error: new Error('Storage request timeout') });
      }
    }, 10000);

    getDownloadURL(storageRef)
      .then((downloadUrl) => {
        clearTimeout(timeoutId);
        if (isMounted) {
          setState({ url: downloadUrl, isLoading: false, error: null });
        }
      })
      .catch((err: StorageError) => {
        clearTimeout(timeoutId);
        if (isMounted) {
          setState({ url: null, isLoading: false, error: err });
        }
      });

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [storagePath, storage]);

  return state;
}
