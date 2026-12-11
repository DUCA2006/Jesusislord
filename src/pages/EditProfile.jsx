import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { categories } from "../data/creators.js";
import { makeUsername } from "../utils/format.js";

const socialFields = [
  { key: "instagram", label: "Instagram", placeholder: "username" },
  { key: "x", label: "X (Twitter)", placeholder: "username" },
  { key: "youtube", label: "YouTube", placeholder: "channel" },
  { key: "website", label: "Website", placeholder: "yoursite.com" },
];

export default function EditProfile() {
  const { profile, isOnboarded, saveProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [category, setCategory] = useState(profile.category || categories[0]);
  const [socials, setSocials] = useState({ ...profile.socials });

  if (!isOnboarded) {
    return <Navigate to="/onboarding" replace />;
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
    saveProfile({
      displayName: displayName.trim(),
      username: cleanUsername,
      bio: bio.trim(),
      category,
      socials,
    });
    showToast("Profile updated");
    navigate("/dashboard");
  }

  return (
    <AppLayout>
      <PageHeader title="Edit profile" subtitle="Changes show on your public page right away." />
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label htmlFor="displayName" className="mb-1.5 block text-sm font-semibold">
            Your name
          </label>
          <input
            id="displayName"
            type="text"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            className="input-field"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="username" className="mb-1.5 block text-sm font-semibold">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(makeUsername(event.target.value))}
            className="input-field"
            autoComplete="username"
          />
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
            rows={3}
            maxLength={160}
            className="input-field resize-none"
          />
          <p className="mt-1 text-right text-xs text-muted">{bio.length}/160</p>
        </div>
        <div className="space-y-3 border-t border-ink-border pt-4">
          <p className="text-sm font-semibold">Social links</p>
          {socialFields.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label htmlFor={`social-${key}`} className="mb-1.5 block text-sm text-muted">
                {label}
              </label>
              <input
                id={`social-${key}`}
                type="text"
                value={socials[key] || ""}
                onChange={(event) => setSocials({ ...socials, [key]: event.target.value.trim() })}
                placeholder={placeholder}
                className="input-field"
              />
            </div>
          ))}
        </div>
        <button type="submit" className="btn-primary w-full">
          Save changes
        </button>
      </form>
    </AppLayout>
  );
}
