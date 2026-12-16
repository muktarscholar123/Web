import admin from 'firebase-admin';
import { env, isFirebaseConfigured } from './env.js';
import { AppError } from '../utils/errors.js';

let initialised = false;

export function initFirebaseAdmin() {
  if (initialised || admin.apps.length > 0) {
    initialised = true;
    return admin.app();
  }

  if (!isFirebaseConfigured()) {
    throw new AppError(
      503,
      'FIREBASE_NOT_CONFIGURED',
      'Firebase Admin SDK credentials are not configured on the backend server. Populate backend/.env from backend/.env.example.'
    );
  }

  const options = {};

  if (env.firebase.projectId && env.firebase.clientEmail && env.firebase.privateKey) {
    options.credential = admin.credential.cert({
      projectId: env.firebase.projectId,
      clientEmail: env.firebase.clientEmail,
      privateKey: env.firebase.privateKey,
    });
  } else {
    options.credential = admin.credential.applicationDefault();
  }

  if (env.firebase.storageBucket) {
    options.storageBucket = env.firebase.storageBucket;
  }

  const app = admin.initializeApp(options);
  initialised = true;
  return app;
}

export function getAuth() {
  initFirebaseAdmin();
  return admin.auth();
}

export function getDb() {
  initFirebaseAdmin();
  return admin.firestore();
}

export function getBucket() {
  initFirebaseAdmin();
  return admin.storage().bucket();
}

export const { FieldValue, Timestamp } = admin.firestore;
