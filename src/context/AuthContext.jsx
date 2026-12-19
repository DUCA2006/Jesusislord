import {

  createContext,

  useContext,

  useEffect,

  useMemo,

  useState,

} from "react";

import { supabase } from "../lib/supabase.js";

const AuthContext = createContext(null);

const defaultProfile = {

  displayName: "",

  username: "",

  bio: "",

  category: "",

  avatar: "",

  socials: {

    instagram: "",

    x: "",

    youtube: "",

    website: "",

  },

  onboarded: false,

};

function mapProfile(data) {

  if (!data) return defaultProfile;

  return {

    displayName: data.display_name || "",

    username: data.username || "",

    bio: data.bio || "",

    category: data.category || "",

    avatar: data.avatar_url || "",

    socials: {

      instagram: data.instagram || "",

      x: data.x || "",

      youtube: data.youtube || "",

      website: data.website || "",

    },

    onboarded: data.onboarded || false,

  };

}

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [profile, setProfile] = useState(defaultProfile);

  const [loading, setLoading] = useState(true);

  async function loadProfile(userId) {

    const { data, error } = await supabase

      .from("creators")

      .select("*")

      .eq("id", userId)

      .maybeSingle();

    if (error) throw error;

    setProfile(mapProfile(data));

  }

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    async function initialize() {

      const {

        data: { session },

      } = await supabase.auth.getSession();

      if (!mounted) return;

      if (session?.user) {

        setUser(session.user);

        try {

          await loadProfile(session.user.id);

        } catch (error) {

          console.error("Profile loading failed:", error);

        }

      }

      if (mounted) setLoading(false);

    }

    initialize();

    const {

      data: { subscription },

    } = supabase.auth.onAuthStateChange(

      async (event, session) => {

        if (!mounted) return;

        setUser(session?.user || null);

        if (session?.user) {

          try {

            await loadProfile(session.user.id);

          } catch (error) {

            console.error(error);

          }

        } else {

          setProfile(defaultProfile);

        }

        setLoading(false);

      }

    );

    return () => {

      mounted = false;

      subscription.unsubscribe();

    };

  }, []);

  async function signIn() {
    if (!supabase) {
      throw new Error(
        "Sign-in is unavailable because Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the deployment settings."
      );
    }

    const { error } = await supabase.auth.signInWithOAuth({

      provider: "google",

      options: {

        redirectTo: window.location.origin,

      },

    });

    if (error) throw error;

  }

  async function signOut() {

    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    setUser(null);

    setProfile(defaultProfile);

  }

  async function completeOnboarding(updates) {

    if (!user) throw new Error("Please sign in first.");

    const payload = {

      id: user.id,

      display_name: updates.displayName,

      username: updates.username,

      bio: updates.bio,

      category: updates.category,

      avatar_url: updates.avatar || null,

      instagram: updates.socials?.instagram || "",

      x: updates.socials?.x || "",

      youtube: updates.socials?.youtube || "",

      website: updates.socials?.website || "",

      onboarded: true,

      updated_at: new Date().toISOString(),

    };

    const { data, error } = await supabase

      .from("creators")

      .upsert(payload, { onConflict: "id" })

      .select()

      .single();

    if (error) throw error;

    setProfile(mapProfile(data));

    return data;

  }

  async function saveProfile(updates) {

    if (!user) throw new Error("Please sign in first.");

    const payload = {

      id: user.id,

      display_name: updates.displayName,

      username: updates.username,

      bio: updates.bio,

      category: updates.category,

      instagram: updates.socials?.instagram || "",

      x: updates.socials?.x || "",

      youtube: updates.socials?.youtube || "",

      website: updates.socials?.website || "",

      updated_at: new Date().toISOString(),

    };

    const { data, error } = await supabase

      .from("creators")

      .update(payload)

      .eq("id", user.id)

      .select()

      .single();

    if (error) throw error;

    setProfile(mapProfile(data));

    return data;

  }

  const value = useMemo(

    () => ({

      user,

      signedIn: Boolean(user),

      profile,

      loading,

      isOnboarded: profile.onboarded,

      signIn,

      signOut,

      saveProfile,

      completeOnboarding,

    }),

    [user, profile, loading]

  );

  return (

    <AuthContext.Provider value={value}>

      {children}

    </AuthContext.Provider>

  );

}

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {

    throw new Error("useAuth must be used inside AuthProvider.");

  }

  return context;

}