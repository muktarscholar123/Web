import { FieldValue, getDb } from '../config/firebaseAdmin.js';

export async function recordAdminLog({
  adminId,
  adminEmail,
  action,
  targetCollection,
  targetId,
  summary,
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
    summary,
    createdAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}
