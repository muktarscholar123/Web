import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { isFirebaseClientConfigured, storage } from './firebase';

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_LISTING_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_AVATAR_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
export const MAX_LISTING_IMAGES = 6;

export function validateImageFile(file, maxBytes = MAX_LISTING_IMAGE_BYTES) {
  if (!file) return 'No file selected.';
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Unsupported file type. Please upload JPG, PNG, or WebP images only.';
  }
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return `File "${file.name}" exceeds the ${maxMb} MB size limit.`;
  }
  return '';
}

function sanitizeFileName(name) {
  return String(name || 'image.jpg')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .slice(0, 64);
}

export async function uploadListingImage({ uid, folderId, file, alt }) {
  if (!isFirebaseClientConfigured || !storage) {
    throw new Error('Firebase Storage is not configured. Check VITE_FIREBASE_* environment variables.');
  }
  const error = validateImageFile(file, MAX_LISTING_IMAGE_BYTES);
  if (error) throw new Error(error);

  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(file.name)}`;
  const path = `listings/${uid}/${folderId}/${safeName}`;
  const storageRef = ref(storage, path);

  await uploadBytes(storageRef, file, { contentType: file.type });
  const url = await getDownloadURL(storageRef);

  return {
    url,
    path,
    alt: alt || file.name.replace(/\.[^.]+$/, '') || 'Agricultural listing image',
  };
}

export async function uploadProfileAvatar({ uid, file }) {
  if (!isFirebaseClientConfigured || !storage) {
    throw new Error('Firebase Storage is not configured. Check VITE_FIREBASE_* environment variables.');
  }
  const error = validateImageFile(file, MAX_AVATAR_IMAGE_BYTES);
  if (error) throw new Error(error);

  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `profiles/${uid}/avatar-${Date.now()}.${ext}`;
  const storageRef = ref(storage, path);

  await uploadBytes(storageRef, file, { contentType: file.type });
  const url = await getDownloadURL(storageRef);
  return { url, path };
}
