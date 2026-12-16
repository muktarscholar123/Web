import { FieldValue, getDb } from '../config/firebaseAdmin.js';

export async function recordAdminAction({
  adminId,
  adminEmail,
  action,
  targetCollection,
  targetId,
  reason,
  metadata = {},
}) {
  const db = getDb();
  const ref = db.collection('adminLogs').doc();
  await ref.set({
    id: ref.id,
    adminId,
    adminEmail: adminEmail || '',
    action,
    targetCollection,
    targetId,
    reason,
    metadata,
    createdAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}
