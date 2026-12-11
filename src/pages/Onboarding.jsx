import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PublicHeader from "../components/PublicHeader.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { categories } from "../data/creators.js";
import { makeUsername } from "../utils/format.js";

export default function Onboarding() {
  const { profile, isOnboarded, completeOnboarding } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(profile.displayName || "");
  const [username, setUsername] = useState(profile.username || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [category, setCategory] = useState(profile.category || categories[0]);
  const [usernameTouched, setUsernameTouched] = useState(false);

  if (isOnboarded) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleNameChange(value) {
    setDisplayName(value);
    if (!usernameTouched) {
      setUsername(makeUsername(value));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const cleanUsername = makeUsername(username);
    if (!displayName.trim()) {
      showToast("Please add your name");
      return;
    }
    if (!cleanUsername) {
      showToast("Please choose a username");
      return;
    }
    completeOnboarding({
      displayName: displayName.trim(),
      username: cleanUsername,
      bio: bio.trim(),
      category,
    });
    showToast("Your page is ready");
    navigate("/dashboard", { replace: true });
  }

  return (
    <div className="min-h-dvh bg-ink text-paper">
      <PublicHeader />
      <main className="mx-auto max-w-xl px-5 py-10">
        <PageHeader
          title="Create your page"
          subtitle="This is what your supporters will see."
          showBack={false}
        />
        <form onSubmit={handleSubmit} className="card space-y-4">
          <div>
            <label htmlFor="displayName" className="mb-1.5 block text-sm font-semibold">
              Your name
            </label>
            <input
              id="displayName"
              type="text"
              value={displayName}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder="e.g. Nelson Ade"
              className="input-field"
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="username" className="mb-1.5 block text-sm font-semibold">
              Username
            </label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-sm text-muted">doMeSmallThing.app/</span>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) => {
                  setUsernameTouched(true);
                  setUsername(makeUsername(event.target.value));
                }}
                placeholder="nelson"
                className="input-field"
                autoComplete="username"
              />
            </div>
          </div>
          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-semibold">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="input-field"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="bio" className="mb-1.5 block text-sm font-semibold">
              Short bio
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder="Tell supporters what you do in one or two sentences."
              rows={3}
              maxLength={160}
              className="input-field resize-none"
            />
            <p className="mt-1 text-right text-xs text-muted">{bio.length}/160</p>
          </div>
          <button type="submit" className="btn-primary w-full">
            Continue
            <ArrowRight size={18} />
          </button>
        </form>
      </main>
    </div>
  );
}
