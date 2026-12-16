import { createApp } from './app.js';
import { env, isFirebaseConfigured } from './config/env.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`MUKSAFAL Marketplace API listening on http://localhost:${env.port}`);
  if (!isFirebaseConfigured()) {
    console.warn(
      '[Warning] Firebase Admin SDK credentials are not yet configured in backend/.env. ' +
        'Copy backend/.env.example to backend/.env and add your service account details.'
    );
  }
});
