'use client';
import { FirebaseContext, type FirebaseContextType } from './provider';
import { initializeFirebase } from './index';
import { useState, useEffect } from 'react';

export const FirebaseClientProvider = ({ children }: { children: React.ReactNode }) => {
  const [firebase, setFirebase] = useState<FirebaseContextType | null>(null);
  useEffect(() => {
    const app = initializeFirebase();
    setFirebase(app);
  }, []);
  if (!firebase) {
    // You can return a loader here
    return <div className="flex h-screen w-screen items-center justify-center"><p>Initializing Firebase...</p></div>;
  }
  return <FirebaseContext.Provider value={firebase}>{children}</FirebaseContext.Provider>;
};
