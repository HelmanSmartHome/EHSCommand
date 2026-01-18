'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { useAuth, useFirestore } from '@/firebase/provider';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const auth = useAuth();
  const firestore = useFirestore();

  useEffect(() => {
    if (!auth || !firestore) {
        // Firebase might not be initialized yet
        return;
    };
    
    const unsubscribe = onAuthStateChanged(auth, async (userAuth) => {
      if (userAuth) {
        // User is signed in
        const userRef = doc(firestore, `users/${userAuth.uid}`);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
            // Create a new user profile in Firestore if it doesn't exist
            await setDoc(userRef, {
                uid: userAuth.uid,
                name: userAuth.displayName,
                email: userAuth.email,
                avatarUrl: userAuth.photoURL,
                role: 'Associate', // Default role
                createdAt: serverTimestamp(),
            }, { merge: true });
        }
        setUser(userAuth);
      } else {
        // User is signed out
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [auth, firestore]);

  return { user, isLoading };
}
