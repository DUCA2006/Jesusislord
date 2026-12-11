import { createContext, useContext, useEffect, useMemo, useState } from "react";

// Temporary authentication. Google sign-in is NOT real yet.
// This stays true until Supabase Google OAuth is connected in Phase 3.
export const TEMP_AUTH_MODE = true;

const STORAGE_KEY = "dmst-auth";

const defaultProfile = {
  displayName: "",
  username: "",
  bio: "",
  category: "",
  avatar: "",
  socials: { instagram: "", x: "", youtube: "", website: "" },
  onboarded: false,
};

const defaultState = {
  signedIn: false,
  profile: defaultProfile,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const saved = JSON.parse(raw);
    return {
      ...defaultState,
      ...saved,
      profile: {
        ...defaultProfile,
        ...(saved.profile || {}),
        socials: { ...defaultProfile.socials, ...(saved.profile?.socials || {}) },
      },
    };
  } catch {
    return defaultState;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({
      signedIn: state.signedIn,
      profile: state.profile,
      isOnboarded: state.profile.onboarded,

      signIn: () => setState((s) => ({ ...s, signedIn: true })),
      signOut: () => setState((s) => ({ ...s, signedIn: false })),

      saveProfile: (updates) =>
        setState((s) => ({
          ...s,
          profile: {
            ...s.profile,
            ...updates,
            socials: { ...s.profile.socials, ...(updates.socials || {}) },
          },
        })),

      completeOnboarding: (updates) =>
        setState((s) => ({
          ...s,
          profile: {
            ...s.profile,
            ...updates,
            onboarded: true,
            socials: { ...s.profile.socials, ...(updates.socials || {}) },
          },
        })),

      resetDemo: () => setState(defaultState),
    }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
