import React, { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@company-web/shared/data-access';
import { toast } from 'sonner';

export type AppRole = 'admin' | 'staff' | 'accountant';

// Authenticator assurance level: 'aal1' = password only, 'aal2' = password + 2-step code.
export type Aal = 'aal1' | 'aal2' | null;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  // Roles from user_roles; null until loaded. An empty list means no access yet.
  roles: AppRole[] | null;
  // 2-step verification: current level of this session and the level the account requires.
  aal: { current: Aal; next: Aal } | null;
  needsMfa: boolean;      // has 2-step turned on but hasn't entered the code in this session
  hasMfa: boolean;        // has a verified authenticator app
  refreshAal: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  sendPasswordReset: (email: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Sign out after this long with no mouse, keyboard or touch activity (any tab).
export const IDLE_LIMIT_MS = 2 * 60 * 60 * 1000;
const ACTIVITY_KEY = 'oreece-hq:last-activity';

function readLastActivity(): number {
  try { return Number(localStorage.getItem(ACTIVITY_KEY)) || Date.now(); } catch { return Date.now(); }
}
function writeLastActivity(t: number) {
  try { localStorage.setItem(ACTIVITY_KEY, String(t)); } catch { /* private mode: per-tab only */ }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [roles, setRoles] = useState<AppRole[] | null>(null);
  const [aal, setAal] = useState<{ current: Aal; next: Aal } | null>(null);

  const refreshAal = useCallback(async () => {
    const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (error || !data) { setAal({ current: null, next: null }); return; }
    setAal({ current: data.currentLevel as Aal, next: data.nextLevel as Aal });
  }, []);

  useEffect(() => {
    // Set up auth state listener BEFORE checking session
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      setIsLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const userId = user?.id;
  const accessToken = session?.access_token;

  useEffect(() => {
    if (!userId) { setRoles(null); return; }
    let cancelled = false;
    supabase.from('user_roles').select('role').eq('user_id', userId).then(({ data }) => {
      if (!cancelled) setRoles((data ?? []).map((r) => r.role as AppRole));
    });
    return () => { cancelled = true; };
  }, [userId]);

  // The assurance level changes whenever the token changes (sign in, 2-step code, refresh).
  useEffect(() => {
    if (!userId) { setAal(null); return; }
    refreshAal();
  }, [userId, accessToken, refreshAal]);

  const signIn = async (email: string, password: string) => {
    writeLastActivity(Date.now());
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const sendPasswordReset = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return { error };
  };

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  // Idle sign-out: shared across tabs through localStorage, checked every minute.
  const lastWrite = useRef(0);
  useEffect(() => {
    if (!userId) return;
    if (Date.now() - readLastActivity() > IDLE_LIMIT_MS) writeLastActivity(Date.now());
    const mark = () => {
      const now = Date.now();
      if (now - lastWrite.current > 30_000) { lastWrite.current = now; writeLastActivity(now); }
    };
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const timer = window.setInterval(async () => {
      if (Date.now() - readLastActivity() > IDLE_LIMIT_MS) {
        await supabase.auth.signOut();
        toast.info('You were signed out after 2 hours of inactivity.');
      }
    }, 60_000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, mark));
      window.clearInterval(timer);
    };
  }, [userId]);

  const needsMfa = !!user && aal?.next === 'aal2' && aal?.current !== 'aal2';
  const hasMfa = aal?.next === 'aal2';

  return (
    <AuthContext.Provider value={{ user, session, isLoading, roles, aal, needsMfa, hasMfa, refreshAal, signIn, sendPasswordReset, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
