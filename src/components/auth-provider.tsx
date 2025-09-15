'use client';

import { auth } from '@/lib/firebase';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import { useState, useEffect, type ReactNode } from 'react';

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        try {
          await signInAnonymously(auth);
        } catch (err: any) {
          console.error('Anonymous sign-in failed:', err);
          if (err.code === 'auth/internal-error' || err.message.includes('missing-api-key')) {
             setError('Firebase is not configured. Please add your Firebase project configuration to src/lib/firebase.ts');
          } else if (err.code === 'auth/configuration-not-found') {
            setError('Anonymous sign-in is not enabled. Please enable it in your Firebase console: Authentication > Sign-in method > Anonymous.');
          } else {
            setError('Could not sign in. Please try again later.');
          }
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Connecting to FoodConnect...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
     return (
      <div className="flex h-screen w-screen items-center justify-center bg-background p-4">
        <div className="max-w-md rounded-lg border border-destructive bg-destructive/10 p-6 text-center text-destructive-foreground">
          <h2 className="text-xl font-bold">Configuration Error</h2>
          <p className="mt-2 text-sm">{error}</p>
        </div>
      </div>
     );
  }

  return <>{children}</>;
}
