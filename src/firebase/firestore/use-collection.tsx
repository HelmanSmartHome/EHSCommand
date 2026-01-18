'use client';
import { useState, useEffect, useRef } from 'react';
import {
  onSnapshot,
  collection,
  query,
  where,
  getDocs,
  type DocumentData,
  type Query,
  type CollectionReference,
} from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

type UseCollectionOptions<T> = {
  // Add any options here, e.g., for filtering, sorting
};

export const useCollection = <T extends DocumentData>(
  q: Query<DocumentData> | CollectionReference<DocumentData> | null,
  options?: UseCollectionOptions<T>
) => {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!q) {
      setLoading(false);
      return;
    }
    
    setLoading(true);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        } as T));
        setData(docs);
        setLoading(false);
      },
      (err) => {
        console.error("useCollection error:", err);
        setError(err);
        setLoading(false);
        const permissionError = new FirestorePermissionError({
            path: 'path' in q ? q.path : 'unknown', // CollectionReference has path, Query does not
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
    );

    return () => unsubscribe();
  }, [q]); // Re-run effect if query changes

  return { data, loading, error };
};
