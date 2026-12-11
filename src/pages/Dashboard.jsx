import { Link, Navigate } from "react-router-dom";

import {
  
  Copy,
  
  Eye,
  
  Pencil,
  
  Heart,
  
  Users,
  
  Wallet,
  
  Settings as SettingsIcon,
  
} from "lucide-react";

import AppLayout from "../components/AppLayout.jsx";

import { useAuth } from "../context/AuthContext.jsx";

import { useToast } from "../context/ToastContext.jsx";

import EmptyState from "../components/EmptyState.jsx";

import { formatNaira } from "../utils/format.js";

export default function Dashboard() {
  
  const { profile, isOnboarded } = useAuth();
  
  const { showToast } = useToast();
  
  if (!isOnboarded) {
    
    return <Navigate to="/onboarding" replace />;
    
  }
  
  const shareLink = `${window.location.host}/${profile.username}`;
  
  const initials = (profile.displayName || "")
    
    .split(" ")
    
    .filter(Boolean)
    
    .slice(0, 2)
    
    .map((word) => word[0].toUpperCase())
    
    .join("");
  
  async function handleCopy() {
    
    try {
      
      await navigator.clipboard.writeText(
        
        `${window.location.origin}/${profile.username}`
        
      );
      
      showToast("Link copied");
      
    } catch {
      
      showToast("Long-press the link to copy it");
      
    }
    
  }
  
  const stats = [
    
    { label: "Total received", value: formatNaira(0), icon: Wallet },
    
    { label: "Supporters", value: 0, icon: Users },
    
    { label: "Profile views", value: 0, icon: Eye },
    
  ];
  
  return (
    
    <AppLayout>

      <header className="flex items-center justify-between gap-4">

        <div>

          <p className="text-sm text-muted">Welcome back</p>

          <h1 className="text-2xl font-bold tracking-tight">

            {profile.displayName}

          </h1>

        </div>

        {profile.avatar ? (

          <img

            src={profile.avatar}

            alt=""

            className="h-12 w-12 rounded-full object-cover"

          />

        ) : (

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-ink">

            {initials}

          </div>

        )}

      </header>

      <section className="card mt-6 border-brand/40">

        <p className="text-sm text-muted">Your public page</p>

        <p className="mt-1 break-all text-base font-semibold text-paper">

          {shareLink}

        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">

          <button

            type="button"

            onClick={handleCopy}

            className="btn-primary !py-2.5 text-sm"

          >

            <Copy size={16} />

            Copy link

          </button>

          <Link

            to={`/${profile.username}`}

            className="btn-secondary !py-2.5 text-sm"

          >

            View page

          </Link>

        </div>

      </section>

      <section className="mt-6 grid grid-cols-3 gap-3">

        {stats.map(({ label, value, icon: Icon }) => (

          <div key={label} className="card !p-4">

            <Icon size={18} className="text-brand" />

            <p className="mt-3 text-base font-bold leading-tight sm:text-lg">

              {value}

            </p>

            <p className="mt-1 text-xs text-muted">{label}</p>

          </div>

        ))}

      </section>

      <section className="mt-6 grid grid-cols-2 gap-3">

        <Link

          to="/edit-profile"

          className="card flex items-center gap-3 transition hover:border-brand"

        >

          <Pencil size={18} className="text-brand" />

          <span className="font-semibold">Edit profile</span>

        </Link>

        <Link

          to="/settings"

          className="card flex items-center gap-3 transition hover:border-brand"

        >

          <SettingsIcon size={18} className="text-brand" />

          <span className="font-semibold">Settings</span>

        </Link>

      </section>

      <section className="mt-8">

        <div className="mb-4 flex items-center justify-between">

          <h2 className="text-lg font-semibold">Recent support</h2>

          <Link

            to="/transactions"

            className="text-sm font-semibold text-brand"

          >

            See all

          </Link>

        </div>

        <EmptyState

          icon={Heart}

          title="No support yet"

          text="Your supporters will appear here when you receive your first successful payment."

        />

      </section>

    </AppLayout>
    
  );
  
}