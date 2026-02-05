'use client';

import { useState, useEffect } from 'react';
import { useStorage } from '@/firebase';
import { ref, getDownloadURL } from 'firebase/storage';

export function useStorageUrl(storagePath: string | null | undefined): string | null {
  const storage = useStorage();
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Reset state when path changes
    setUrl(null);
    setError(null);

    if (!storagePath) {
        return;
    }

    // If the path is already a full URL (http, https, or data URI), just use it.
    if (storagePath.startsWith('http') || storagePath.startsWith('data:')) {
        setUrl(storagePath);
        return;
    }
    
    if (storage) {
      let isMounted = true;
      
      const storageRef = ref(storage, storagePath);

      getDownloadURL(storageRef)
        .then((downloadUrl) => {
          if (isMounted) {
            setUrl(downloadUrl);
          }
        })
        .catch((err) => {
          if (isMounted) {
            // Don't log 404s as errors in the console as it's expected that some files may not exist yet.
            if (err.code !== 'storage/object-not-found') {
                console.error(`Error getting download URL for ${storagePath}:`, err);
            }
            setError(err);
          }
        });

      return () => {
        isMounted = false;
      };
    }
  }, [storagePath, storage]);

  // Return the URL once it's resolved. If it's loading or there was an error, this will be null.
  // Components can then decide to show a skeleton, a fallback, or nothing.
  return url;
}
