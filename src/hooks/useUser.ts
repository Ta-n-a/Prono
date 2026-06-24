import { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '../lib/types';
import { saveUser, getUser, deleteUserAccount } from '../lib/firebase';

const STORAGE_KEY = 'cdl_current_user';
const ADMIN_CODE = 'Fluffy09042000!?';

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (odName: string, adminCode?: string) => {
    const normalized = odName.trim().toLowerCase();
    const isAdmin = adminCode === ADMIN_CODE;
    const profile: UserProfile = {
      odName: normalized,
      isAdmin,
      createdAt: Date.now(),
    };

    const existing = await getUser(normalized);
    if (existing) {
      const updated = { ...existing, isAdmin };
      await saveUser(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setUser(updated);
    } else {
      await saveUser(profile);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setUser(profile);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const deleteAccount = useCallback(async (odName: string) => {
    await deleteUserAccount(odName);
    if (user?.odName === odName) {
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    }
  }, [user]);

  return { user, loading, login, logout, deleteAccount };
}
