import { createApp } from './src/app.js';
import { env, isFirebaseConfigured } from './src/config/env.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(`MUKSAFAL Company API listening on http://localhost:${env.port}`);
  if (!isFirebaseConfigured()) {
    console.warn(
      '[Warning] Firebase Admin SDK credentials are not yet configured in backend/.env. ' +
        'Copy backend/.env.example to backend/.env and add your service account details.'
    );
  }
});
