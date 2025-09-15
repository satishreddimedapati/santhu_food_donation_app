import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// IMPORTANT: Replace with your own Firebase configuration
const firebaseConfig = {
  "projectId": "studio-2737652210-c5a05",
  "appId": "1:916086351623:web:326734d9b2b8b57a67c7a2",
  "storageBucket": "studio-2737652210-c5a05.appspot.com",
  "apiKey": "AIzaSyDSpTZs5Bpr1ubm5LSheX7q31ILJsgpaMg",
  "authDomain": "studio-2737652210-c5a05.firebaseapp.com",
  "messagingSenderId": "916086351623"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
