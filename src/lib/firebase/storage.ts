import {
  deleteObject,
  getDownloadURL,
  ref,
  type StorageReference,
  uploadBytes,
  type UploadMetadata,
  type UploadResult,
} from 'firebase/storage';
import { getFirebaseStorage } from './client';

export type StorageCategory =
  | 'avatars'
  | 'listening-audio'
  | 'speaking-recordings'
  | 'writing-submissions'
  | 'learning-assets';

export interface UploadStorageFileParams {
  path: string;
  file: Blob | Uint8Array | ArrayBuffer;
  contentType?: string;
  customMetadata?: Record<string, string>;
}

function sanitizeSegment(input: string): string {
  return input
    .trim()
    .replace(/\.\./g, '')
    .replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function buildUserSubmissionPath(
  uid: string,
  category: Extract<
    StorageCategory,
    'avatars' | 'speaking-recordings' | 'writing-submissions'
  >,
  filename: string
): string {
  const safeUid = sanitizeSegment(uid);
  const safeName = sanitizeSegment(filename);
  return `user-submissions/${safeUid}/${category}/${safeName}`;
}

export function buildPublicAssetPath(
  category: Extract<StorageCategory, 'listening-audio' | 'learning-assets'>,
  assetId: string,
  filename: string
): string {
  const safeAssetId = sanitizeSegment(assetId);
  const safeName = sanitizeSegment(filename);
  return `public-assets/${category}/${safeAssetId}/${safeName}`;
}

export function getStorageRef(path: string): StorageReference {
  return ref(getFirebaseStorage(), path);
}

export async function uploadStorageFile({
  path,
  file,
  contentType,
  customMetadata,
}: UploadStorageFileParams): Promise<UploadResult> {
  const storageRef = getStorageRef(path);
  const metadata: UploadMetadata = {
    ...(contentType ? { contentType } : {}),
    ...(customMetadata ? { customMetadata } : {}),
  };
  return uploadBytes(storageRef, file, metadata);
}

export async function fetchStorageDownloadUrl(path: string): Promise<string> {
  return getDownloadURL(getStorageRef(path));
}

export async function deleteStorageFile(path: string): Promise<void> {
  await deleteObject(getStorageRef(path));
}
