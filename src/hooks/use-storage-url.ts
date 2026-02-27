'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/firebase';
import { ref, getDownloadURL, StorageError } from 'firebase/storage';

interface StorageUrlResult {
  url: string | null;
  isLoading: boolean;
  error: StorageError | null;
}

export function useStorageUrl(storagePath: string | null | undefined): StorageUrlResult {
  const storage = useStorage();
  const [state, setState] = useState<StorageUrlResult>({
    url: null,
    isLoading: !!storagePath,
    error: null,
  });

  useEffect(() => {
    if (!storagePath) {
      setState({ url: null, isLoading: false, error: null });
      return;
    }

    // If the path is already a full URL, just use it.
    if (storagePath.startsWith('http') || storagePath.startsWith('data:')) {
      setState({ url: storagePath, isLoading: false, error: null });
      return;
    }
    
    if (!storage) {
      setState(prev => ({ ...prev, isLoading: false }));
      return;
    }

    setState({ url: null, isLoading: true, error: null });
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
          // 404 is a "valid" state meaning no file exists yet
          setState({ url: null, isLoading: false, error: err });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [storagePath, storage]);

  return state;
}
