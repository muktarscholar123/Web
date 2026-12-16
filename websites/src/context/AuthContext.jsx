import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as updateFirebaseDisplayName,
} from 'firebase/auth';
import { auth, isFirebaseClientConfigured } from '../services/firebase';
import { marketplaceApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [loading, setLoading] = useState(isFirebaseClientConfigured);

  const refreshProfile = useCallback(async () => {
    if (!auth?.currentUser) {
      setProfile(null);
      return null;
    }
    try {
      const res = await marketplaceApi.getMyProfile();
      setProfile(res.data);
      return res.data;
    } catch {
      return null;
    }
  }, []);

  const refreshNotifications = useCallback(async () => {
    if (!auth?.currentUser) {
      setUnreadNotifications(0);
      return;
    }
    try {
      const res = await marketplaceApi.getNotifications();
      setUnreadNotifications(res.meta?.unreadCount || 0);
    } catch {
      setUnreadNotifications(0);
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
        await Promise.all([refreshProfile(), refreshNotifications()]);
      } else {
        setProfile(null);
        setUnreadNotifications(0);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [refreshProfile, refreshNotifications]);

  const register = useCallback(async ({ email, password, displayName, businessName, phone, whatsappNumber, location }) => {
    if (!isFirebaseClientConfigured || !auth) {
      throw new Error('Firebase Authentication is not configured. Populate .env from .env.example.');
    }
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateFirebaseDisplayName(credential.user, { displayName });
    const res = await marketplaceApi.initProfile({
      displayName,
      businessName: businessName || '',
      phone: phone || '',
      whatsappNumber: whatsappNumber || '',
      location: location || '',
    });
    setProfile(res.data);
    return res.data;
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      if (!isFirebaseClientConfigured || !auth) {
        throw new Error('Firebase Authentication is not configured. Populate .env from .env.example.');
      }
      await signInWithEmailAndPassword(auth, email, password);
      const userProfile = await refreshProfile();
      await refreshNotifications();
      return userProfile;
    },
    [refreshProfile, refreshNotifications]
  );

  const logout = useCallback(async () => {
    if (auth) {
      await signOut(auth);
    }
    setFirebaseUser(null);
    setProfile(null);
    setUnreadNotifications(0);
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
      profile,
      isAuthenticated: Boolean(firebaseUser),
      isAdmin: Boolean(profile?.isAdmin),
      isFirebaseConfigured: isFirebaseClientConfigured,
      loading,
      unreadNotifications,
      refreshProfile,
      refreshNotifications,
      register,
      login,
      logout,
      resetPassword,
    }),
    [
      firebaseUser,
      profile,
      loading,
      unreadNotifications,
      refreshProfile,
      refreshNotifications,
      register,
      login,
      logout,
      resetPassword,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
