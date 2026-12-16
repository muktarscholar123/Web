/**
 * Provisions or revokes an authorised MUKSAFAL administrator in Firebase Auth + Firestore `administrators/{uid}`.
 *
 * Usage:
 *   node src/scripts/setAdminClaim.js --email staff@muksafal.com --admin true --name "MUKSAFAL Admin"
 */
import { FieldValue, getAuth, getDb } from '../config/firebaseAdmin.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--email') args.email = argv[i + 1];
    if (argv[i] === '--admin') args.admin = argv[i + 1] === 'true';
    if (argv[i] === '--name') args.name = argv[i + 1];
  }
  return args;
}

async function run() {
  const { email, admin, name } = parseArgs(process.argv.slice(2));
  if (!email || typeof admin !== 'boolean') {
    console.error('Usage: node src/scripts/setAdminClaim.js --email <email> --admin <true|false> [--name "Full Name"]');
    process.exit(1);
  }

  const auth = getAuth();
  const db = getDb();
  const userRecord = await auth.getUserByEmail(email);

  await auth.setCustomUserClaims(userRecord.uid, { admin });
  await db
    .collection('administrators')
    .doc(userRecord.uid)
    .set(
      {
        uid: userRecord.uid,
        email: userRecord.email || email,
        displayName: name || userRecord.displayName || 'MUKSAFAL Administrator',
        role: 'admin',
        isActive: admin,
        updatedAt: FieldValue.serverTimestamp(),
        createdAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

  console.log(`Administrator status for ${userRecord.email} (${userRecord.uid}) set to: ${admin}`);
  console.log('The administrator should sign out and sign in again for new custom claims to take effect.');
}

run().catch((err) => {
  console.error('Failed to update administrator claim:', err.message);
  process.exit(1);
});
