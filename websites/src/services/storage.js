import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { isFirebaseClientConfigured, storage } from './firebase';

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageFile(file) {
  if (!file) return 'No file selected.';
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Unsupported format. Please upload JPG, PNG, or WebP images only.';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `"${file.name}" exceeds the 5 MB file size limit.`;
  }
  return '';
}

function sanitizeFileName(name) {
  return String(name || 'image.jpg')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .slice(0, 64);
}

/**
 * Uploads an image to Firebase Storage under products/{entityId}/, services/{entityId}/, or company/.
 * Supports real-time progress reporting via onProgress(percent).
 */
export function uploadCompanyImage({ folder, entityId = 'general', file, alt, onProgress }) {
  return new Promise((resolve, reject) => {
    if (!isFirebaseClientConfigured || !storage) {
      reject(
        new Error(
          'Firebase Storage is not configured. Add VITE_FIREBASE_* keys to .env to enable image uploads.'
        )
      );
      return;
    }

    const error = validateImageFile(file);
    if (error) {
      reject(new Error(error));
      return;
    }

    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${sanitizeFileName(file.name)}`;
    const path =
      folder === 'company' ? `company/${safeName}` : `${folder}/${entityId}/${safeName}`;
    const storageRef = ref(storage, path);
    const task = uploadBytesResumable(storageRef, file, { contentType: file.type });

    task.on(
      'state_changed',
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (uploadErr) => reject(uploadErr),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve({
            url,
            path,
            alt: alt || file.name.replace(/\.[^.]+$/, '') || 'MUKSAFAL Agric & Trading image',
          });
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

export async function deleteStorageImage(path) {
  if (!path || !isFirebaseClientConfigured || !storage) return;
  try {
    await deleteObject(ref(storage, path));
  } catch {
    // Ignore already-deleted objects
  }
}
