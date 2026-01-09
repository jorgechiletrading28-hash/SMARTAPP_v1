import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeFirebase, getFirebaseAuth, getFirebaseDb } from '../config/firebase';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize Firebase
    initializeFirebase();
    const auth = getFirebaseAuth();
    
    if (!auth) {
      setIsLoading(false);
      return;
    }

    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      
      if (fbUser) {
        // Fetch user data from Firestore
        const userData = await fetchUserData(fbUser.uid);
        setUser(userData);
        
        // Save to AsyncStorage for offline access
        if (userData) {
          await AsyncStorage.setItem('currentUser', JSON.stringify(userData));
        }
      } else {
        setUser(null);
        await AsyncStorage.removeItem('currentUser');
      }
      
      setIsLoading(false);
    });

    // Try to restore user from AsyncStorage
    restoreUser();

    return () => unsubscribe();
  }, []);

  const restoreUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('currentUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error('Error restoring user:', e);
    }
  };

  const fetchUserData = async (uid: string): Promise<User | null> => {
    const db = getFirebaseDb();
    if (!db) return null;

    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        return {
          id: userDoc.id,
          uniqueCode: data.uniqueCode || '',
          username: data.username || '',
          name: data.name || '',
          email: data.email || '',
          rut: data.rut,
          role: data.role as UserRole,
          isActive: data.isActive ?? true,
          courseId: data.courseId,
          sectionId: data.sectionId,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
        };
      }
    } catch (e) {
      console.error('Error fetching user data:', e);
    }
    return null;
  };

  const signIn = async (email: string, password: string) => {
    setError(null);
    setIsLoading(true);
    
    const auth = getFirebaseAuth();
    if (!auth) {
      setError('Firebase no está inicializado');
      setIsLoading(false);
      return;
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const userData = await fetchUserData(credential.user.uid);
      setUser(userData);
      
      if (userData) {
        await AsyncStorage.setItem('currentUser', JSON.stringify(userData));
      }
    } catch (e: any) {
      console.error('Sign in error:', e);
      if (e.code === 'auth/user-not-found') {
        setError('Usuario no encontrado');
      } else if (e.code === 'auth/wrong-password') {
        setError('Contraseña incorrecta');
      } else if (e.code === 'auth/invalid-email') {
        setError('Email inválido');
      } else {
        setError('Error al iniciar sesión');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    const auth = getFirebaseAuth();
    if (auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    setFirebaseUser(null);
    await AsyncStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        isLoading,
        isAuthenticated: !!user,
        signIn,
        signOut,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
