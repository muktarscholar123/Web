import dotenv from 'dotenv';

dotenv.config();

const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY || '';

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
    privateKey: rawPrivateKey.replace(/\\n/g, '\n'),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
  },
};

export function isFirebaseConfigured() {
  return Boolean(
    (env.firebase.projectId && env.firebase.clientEmail && env.firebase.privateKey) ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS
  );
}
