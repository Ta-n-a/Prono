import { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '../lib/types';
import { saveUser, getUser } from '../lib/firebase';

const STORAGE_KEY = 'cdl_current_user';
const ADMIN_NAMES = ['hadrien', 'admin'];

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

  const login = useCallback(async (odName: string) => {
    const normalized = odName.trim().toLowerCase();
    const profile: UserProfile = {
      odName: normalized,
      isAdmin: ADMIN_NAMES.includes(normalized),
      createdAt: Date.now(),
    };

    const existing = await getUser(normalized);
    if (!existing) {
      await saveUser(profile);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing || profile));
    setUser(existing || profile);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  return { user, loading, login, logout };
}
