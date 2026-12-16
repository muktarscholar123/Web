import { FieldValue, getDb } from '../config/firebaseAdmin.js';

export async function createNotification({
  userId,
  type,
  title,
  message,
  relatedEntityType = null,
  relatedEntityId = null,
}) {
  if (!userId) return null;
  const db = getDb();
  const ref = db.collection('notifications').doc();
  const payload = {
    id: ref.id,
    userId,
    type,
    title,
    message,
    relatedEntityType,
    relatedEntityId,
    isRead: false,
    createdAt: FieldValue.serverTimestamp(),
  };
  await ref.set(payload);
  return ref.id;
}
