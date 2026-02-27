'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/firebase';
import { ref, getDownloadURL, StorageError } from 'firebase/storage';

interface StorageUrlResult {
  url: string | null;
  isLoading: boolean;
  error: StorageError | null;
}

/**
 * A robust hook to fetch download URLs from Firebase Storage.
 * Designed to handle missing files (404s) and service delays gracefully.
 */
export function useStorageUrl(storagePath: string | null | undefined): StorageUrlResult {
  const storage = useStorage();
  const [state, setState] = useState<StorageUrlResult>({
    url: null,
    isLoading: false, // Passively start at false to prevent UI hangs
    error: null,
  });

  useEffect(() => {
    // 1. Exit early if no path is provided
    if (!storagePath) {
      setState({ url: null, isLoading: false, error: null });
      return;
    }

    // 2. Direct use for absolute URLs or Data URIs
    if (storagePath.startsWith('http') || storagePath.startsWith('data:')) {
      setState({ url: storagePath, isLoading: false, error: null });
      return;
    }
    
    // 3. Wait for storage service to initialize
    if (!storage) {
      return;
    }

    // 4. Trigger active load
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    let isMounted = true;
    
    const storageRef = ref(storage, storagePath);

    getDownloadURL(storageRef)
      .then((downloadUrl) => {
        if (isMounted) {
          setState({ url: downloadUrl, isLoading: false, error: null });
        }
      })
      .catch((err: StorageError) => {
        if (isMounted) {
          // If file not found (404), it's a valid "empty" state, not a hang condition
          setState({ url: null, isLoading: false, error: err });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [storagePath, storage]);

  return state;
}
