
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
 * A robust hook to fetch download URLs from Firebase Storage.
 * Designed to handle missing files (404s), service delays, and hangs gracefully.
 */
export function useStorageUrl(storagePath: string | null | undefined): StorageUrlResult {
  const storage = useStorage();
  const [state, setState] = useState<StorageUrlResult>({
    url: null,
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;
    let timeoutId: NodeJS.Timeout;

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
    // We only set isLoading to true if we have a real path AND storage is ready to check it
    if (!storage) {
      setState({ url: null, isLoading: false, error: null });
      return;
    }

    // 4. Trigger active load with a safety failsafe
    setState({ url: null, isLoading: true, error: null });
    
    const storageRef = ref(storage, storagePath);

    // Safety failsafe: If the promise hangs for more than 5 seconds, fail gracefully.
    timeoutId = setTimeout(() => {
      if (isMounted) {
        setState({ url: null, isLoading: false, error: new Error('Request timed out') });
      }
    }, 5000);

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
          // If file not found (404), it's a valid "empty" state, not a hang condition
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
