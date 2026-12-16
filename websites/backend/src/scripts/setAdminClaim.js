/**
 * Safely grants or revokes verified administrator privileges for an existing Firebase Auth user.
 * Sets BOTH Firebase Auth custom claim (`admin: true|false`) AND Firestore `users/{uid}.role`.
 *
 * Usage:
 *   node src/scripts/setAdminClaim.js --email admin@example.com --admin true
 */
import { FieldValue, getAuth, getDb } from '../config/firebaseAdmin.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--email') args.email = argv[i + 1];
    if (argv[i] === '--admin') args.admin = argv[i + 1] === 'true';
  }
  return args;
}

async function run() {
  const { email, admin } = parseArgs(process.argv.slice(2));
  if (!email || typeof admin !== 'boolean') {
    console.error('Usage: node src/scripts/setAdminClaim.js --email <email> --admin <true|false>');
    process.exit(1);
  }

  const auth = getAuth();
  const db = getDb();
  const userRecord = await auth.getUserByEmail(email);

  await auth.setCustomUserClaims(userRecord.uid, { admin });
  await db
    .collection('users')
    .doc(userRecord.uid)
    .set(
      {
        uid: userRecord.uid,
        email: userRecord.email || email,
        role: admin ? 'admin' : 'user',
        accountStatus: 'active',
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

  console.log(
    `Updated user ${userRecord.email} (${userRecord.uid}): admin claim = ${admin}, role = ${
      admin ? 'admin' : 'user'
    }`
  );
  console.log('Note: The user must sign out and sign in again (or refresh their ID token) for claims to take effect.');
}

run().catch((err) => {
  console.error('Failed to update admin claim:', err.message);
  process.exit(1);
});
