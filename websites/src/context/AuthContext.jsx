import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseClientConfigured } from '../services/firebase';
import { companyApi } from '../services/api';

const AuthContext = createContext(null);

/**
 * Administrator-only Firebase Authentication context.
 * Public visitors never sign in or register; this context exists strictly for /admin/login and /admin.
 */
export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(isFirebaseClientConfigured);

  const verifyAdminSession = useCallback(async () => {
    if (!auth?.currentUser) {
      setAdminProfile(null);
      return null;
    }
    try {
      const res = await companyApi.getAdminProfile();
      setAdminProfile(res.data);
      setAuthError('');
      return res.data;
    } catch (err) {
      setAdminProfile(null);
      setAuthError(err.message || 'Unable to verify administrator privileges.');
      return null;
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseClientConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await verifyAdminSession();
      } else {
        setAdminProfile(null);
        setAuthError('');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [verifyAdminSession]);

  const login = useCallback(
    async ({ email, password }) => {
      if (!isFirebaseClientConfigured || !auth) {
        throw new Error(
          'Firebase Authentication is not configured. Populate .env from .env.example with your Firebase Web SDK keys.'
        );
      }
      setAuthError('');
      await signInWithEmailAndPassword(auth, email, password);
      const profile = await verifyAdminSession();
      if (!profile) {
        await signOut(auth);
        throw new Error(
          'This account does not have verified MUKSAFAL administrator privileges, or the backend API is unreachable.'
        );
      }
      return profile;
    },
    [verifyAdminSession]
  );

  const logout = useCallback(async () => {
    if (auth) {
      await signOut(auth);
    }
    setFirebaseUser(null);
    setAdminProfile(null);
    setAuthError('');
  }, []);

  const resetPassword = useCallback(async (email) => {
    if (!isFirebaseClientConfigured || !auth) {
      throw new Error('Firebase Authentication is not configured.');
    }
    await sendPasswordResetEmail(auth, email);
  }, []);

  const value = useMemo(
    () => ({
      firebaseUser,
      adminProfile,
      isAdmin: Boolean(firebaseUser && adminProfile?.isAdmin),
      isFirebaseConfigured: isFirebaseClientConfigured,
      authError,
      loading,
      login,
      logout,
      resetPassword,
      verifyAdminSession,
    }),
    [firebaseUser, adminProfile, authError, loading, login, logout, resetPassword, verifyAdminSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside an AuthProvider.');
  return ctx;
}
