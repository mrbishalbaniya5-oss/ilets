import {
  collection,
  deleteDoc,
  doc,
  type DocumentData,
  getDoc,
  getDocFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  type QueryConstraint,
  serverTimestamp,
  setDoc,
  type SetOptions,
  Timestamp,
  updateDoc,
  type UpdateData,
  where,
} from 'firebase/firestore';
import { getFirebaseAuth, getFirebaseFirestore } from './client';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreProviderInfo {
  providerId: string | null;
  email: string | null;
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | null;
    email: string | null;
    emailVerified: boolean | null;
    isAnonymous: boolean | null;
    tenantId: string | null;
    providerInfo: FirestoreProviderInfo[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser =
    typeof window !== 'undefined' ? getFirebaseAuth().currentUser : null;

  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: currentUser?.uid ?? null,
      email: currentUser?.email ?? null,
      emailVerified: currentUser?.emailVerified ?? null,
      isAnonymous: currentUser?.isAnonymous ?? null,
      tenantId: currentUser?.tenantId ?? null,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId ?? null,
          email: provider.email ?? null,
        })) ?? [],
    },
  };

  const serialized = JSON.stringify(errInfo);
  console.error('Firestore Error:', serialized);
  throw new Error(serialized);
}

export async function testFirestoreConnection(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    const firestore = getFirebaseFirestore();
    await getDocFromServer(doc(firestore, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
    return false;
  }
}

export async function getDocumentById<T extends DocumentData>(
  collectionPath: string,
  documentId: string
): Promise<(T & { id: string }) | null> {
  const fullPath = `${collectionPath}/${documentId}`;
  try {
    const firestore = getFirebaseFirestore();
    const snapshot = await getDoc(doc(firestore, collectionPath, documentId));
    if (!snapshot.exists()) {
      return null;
    }
    return { id: snapshot.id, ...(snapshot.data() as T) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, fullPath);
  }
}

export async function setDocument<T extends DocumentData>(
  collectionPath: string,
  documentId: string,
  data: T,
  options?: SetOptions
): Promise<void> {
  const fullPath = `${collectionPath}/${documentId}`;
  try {
    const firestore = getFirebaseFirestore();
    const ref = doc(firestore, collectionPath, documentId);
    if (options) {
      await setDoc(ref, data, options);
    } else {
      await setDoc(ref, data);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, fullPath);
  }
}

export async function updateDocument<T extends DocumentData>(
  collectionPath: string,
  documentId: string,
  data: UpdateData<T>
): Promise<void> {
  const fullPath = `${collectionPath}/${documentId}`;
  try {
    const firestore = getFirebaseFirestore();
    await updateDoc(doc(firestore, collectionPath, documentId), data as UpdateData<DocumentData>);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, fullPath);
  }
}

export async function deleteDocumentById(
  collectionPath: string,
  documentId: string
): Promise<void> {
  const fullPath = `${collectionPath}/${documentId}`;
  try {
    const firestore = getFirebaseFirestore();
    await deleteDoc(doc(firestore, collectionPath, documentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, fullPath);
  }
}

export async function queryDocuments<T extends DocumentData>(
  collectionPath: string,
  constraints: readonly QueryConstraint[] = []
): Promise<Array<T & { id: string }>> {
  try {
    const firestore = getFirebaseFirestore();
    const q = query(collection(firestore, collectionPath), ...constraints);
    const snapshot = await getDocs(q);
    return snapshot.docs.map((item) => ({
      id: item.id,
      ...(item.data() as T),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
}

export { limit, orderBy, serverTimestamp, Timestamp, where };
