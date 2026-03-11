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
 */
export function useStorageUrl(storagePath: string | null | undefined): StorageUrlResult {
  const storage = useStorage();
  const [state, setState] = useState<StorageUrlResult>(() => {
    // Initial state optimization: if no path, return empty state immediately
    if (!storagePath) return { url: null, isLoading: false, error: null };
    // If absolute URL, return it immediately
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
    const timeoutId = setTimeout(() => {
      if (isMounted && state.isLoading) {
        setState({ url: null, isLoading: false, error: new Error('Storage request timeout') });
      }
    }, 3000);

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
          // Log error but set isLoading to false to trigger fallback in BrandIdentity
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
