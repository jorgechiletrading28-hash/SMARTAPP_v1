// Firebase Configuration for React Native
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth, initializeAuth, browserLocalPersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCX9xW0DwSf-5B9au4NmK3Qc2qF9Vtx1Co",
  authDomain: "superjf1234-e9cbc.firebaseapp.com",
  projectId: "superjf1234-e9cbc",
  storageBucket: "superjf1234-e9cbc.firebasestorage.app",
  messagingSenderId: "742753294911",
  appId: "1:742753294911:web:610940c0a3c4ba5ae6768a",
  measurementId: "G-9VYKHSGDL4"
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

export function initializeFirebase(): { app: FirebaseApp; db: Firestore; auth: Auth } {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
    
    // Initialize Auth for React Native
    try {
      // Try to use React Native persistence if available
      const ReactNativeAsyncStorage = require('@react-native-async-storage/async-storage').default;
      const { getReactNativePersistence } = require('firebase/auth');
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage)
      });
    } catch (e) {
      // Fallback to regular auth
      auth = getAuth(app);
    }
    
    db = getFirestore(app);
    
    console.log('✅ Firebase initialized for React Native');
  } else {
    app = getApps()[0];
    db = getFirestore(app);
    auth = getAuth(app);
  }

  return { app: app!, db: db!, auth: auth! };
}

export function getFirebaseApp(): FirebaseApp | null {
  return app;
}

export function getFirebaseDb(): Firestore | null {
  return db;
}

export function getFirebaseAuth(): Auth | null {
  return auth;
}

export { app, db, auth };
