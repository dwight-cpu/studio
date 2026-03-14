'use client';

import { useState, useEffect, useRef } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

/**
 * Listens for globally emitted 'permission-error' events.
 * Displays a non-intrusive toast instead of throwing a disruptive full-page error.
 * Includes de-duplication logic to prevent error spam from recurring listeners.
 */
export function FirebaseErrorListener() {
  const { toast } = useToast();
  const lastErrorRef = useRef<{ path: string; time: number } | null>(null);

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      const now = Date.now();
      const path = error.request.path;

      // Prevent spam: Don't show the same error for the same path more than once every 10 seconds
      if (
        lastErrorRef.current &&
        lastErrorRef.current.path === path &&
        now - lastErrorRef.current.time < 10000
      ) {
        return;
      }

      lastErrorRef.current = { path, time: now };

      // Log to console for background monitoring without interrupting the user
      console.warn("Firestore Access Restricted:", {
        operation: error.request.method,
        path: error.request.path,
        reason: "Missing or insufficient permissions"
      });

      // Show a subtle toast instead of crashing the UI
      toast({
        variant: "destructive",
        title: "Access Restricted",
        description: `You don't have sufficient permissions to access ${path.split('/').pop() || 'this resource'}.`,
      });
    };

    errorEmitter.on('permission-error', handleError);
    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [toast]);

  return null;
}
