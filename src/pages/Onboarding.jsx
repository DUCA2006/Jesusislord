import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { Camera, Check } from "lucide-react";

import Logo from "../components/Logo.jsx";

import { useAuth } from "../context/AuthContext.jsx";

import { useToast } from "../context/ToastContext.jsx";

import { categories, creators } from "../data/creators.js";

import { makeUsername } from "../utils/format.js";

const reservedUsernames = [

  "dashboard", "settings", "discover", "help", "privacy", "terms", "signin",

  "onboarding", "transactions", "notifications", "edit-profile", "support", "api",

];

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

const MAX_BIO = 160;

export default function Onboarding() {

  const { profile, completeOnboarding } = useAuth();

  const navigate = useNavigate();

  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState(profile.displayName || "");

  const [username, setUsername] = useState(profile.username || "");

  const [usernameTouched, setUsernameTouched] = useState(Boolean(profile.username));

  const [bio, setBio] = useState(profile.bio || "");

  const [category, setCategory] = useState(profile.category || "");

  const [avatar, setAvatar] = useState(profile.avatar || "");

  const [saving, setSaving] = useState(false);

  const [socials, setSocials] = useState({

    instagram: profile.socials?.instagram || "",

    x: profile.socials?.x || "",

    youtube: profile.socials?.youtube || "",

    website: profile.socials?.website || "",

  });

  const [errors, setErrors] = useState({});

  const initials = displayName

    .split(" ")

    .filter(Boolean)

    .slice(0, 2)

    .map((word) => word[0].toUpperCase())

    .join("") || "?";

  function handleNameChange(value) {

    setDisplayName(value);

    if (!usernameTouched) {

      setUsername(makeUsername(value));

    }

  }

  function handleUsernameChange(value) {

    setUsernameTouched(true);

    setUsername(makeUsername(value));

  }

  function handleImage(event) {

    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      setErrors((e) => ({

        ...e,

        avatar: "Please choose an image file.",

      }));

      return;

    }

    if (file.size > MAX_IMAGE_BYTES) {

      setErrors((e) => ({

        ...e,

        avatar: "Please choose an image under 2MB.",

      }));

      return;

    }

    const reader = new FileReader();

    reader.onload = () => {

      setAvatar(reader.result);

      setErrors((e) => ({

        ...e,

        avatar: undefined,

      }));

    };

    reader.readAsDataURL(file);

  }

  function validate() {

    const next = {};

    const cleanUsername = username.trim().toLowerCase();

    if (!displayName.trim()) {

      next.displayName = "Please enter your display name.";

    }

    if (cleanUsername.length < 3) {

      next.username = "Your username needs at least 3 letters or numbers.";

    } else if (!/^[a-z0-9]+$/.test(cleanUsername)) {

      next.username = "Use only lowercase letters and numbers.";

    } else if (

      reservedUsernames.includes(cleanUsername) ||

      (creators.some((c) => c.username === cleanUsername) &&

        cleanUsername !== profile.username)

    ) {

      next.username = "That username is taken. Try another one.";

    }

    if (!category) {

      next.category = "Please choose a category.";

    }

    if (!bio.trim()) {

      next.bio = "Tell supporters a little about what you do.";

    }

    return next;

  }

  async function handleSubmit(event) {

    event.preventDefault();

    if (saving) return;

    const found = validate();

    setErrors(found);

    if (Object.keys(found).length > 0) {

      showToast("Please fix the highlighted fields.");

      return;

    }

    setSaving(true);

    try {

      await completeOnboarding({

        displayName: displayName.trim(),

        username: username.trim().toLowerCase(),

        bio: bio.trim(),

        category,

        avatar,

        socials: {

          instagram: socials.instagram.replace(/^@/, "").trim(),

          x: socials.x.replace(/^@/, "").trim(),

          youtube: socials.youtube.replace(/^@/, "").trim(),

          website: socials.website.trim(),

        },

      });

      showToast("Your page is ready!");

      navigate("/dashboard", { replace: true });

    } catch (error) {

      console.error("Onboarding save failed:", error);

      showToast(

        error.message || "Could not save your page. Please try again."

      );

    } finally {

      setSaving(false);

    }

  }

  const inputClass = (hasError) =>

    `input-field ${hasError ? "!border-red-400" : ""}`;

  return (

    <div className="min-h-dvh bg-ink text-paper">

      <header className="sticky top-0 z-30 border-b border-ink-border bg-ink/95 px-5 py-4 backdrop-blur">

        <div className="mx-auto flex max-w-xl items-center justify-between">

          <Logo size={32} showWordmark />

          <span className="text-xs font-medium text-muted">

            About 2 minutes

          </span>

        </div>

      </header>

      <form

        onSubmit={handleSubmit}

        noValidate

        className="mx-auto max-w-xl space-y-8 px-5 pb-16 pt-8"

      >

        <div>

          <h1 className="text-3xl font-bold tracking-tight">

            Create your page

          </h1>

          <p className="mt-2 text-muted">

            Just the essentials. You can change everything later from your dashboard.

          </p>

        </div>

        {/* Profile picture */}

        <section className="card flex items-center gap-5">

          <label

            className="group relative cursor-pointer"

            aria-label="Upload profile picture"

          >

            {avatar ? (

              <img

                src={avatar}

                alt="Your profile preview"

                className="h-20 w-20 rounded-full object-cover"

              />

            ) : (

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-xl font-bold text-ink">

                {initials}

              </div>

            )}

            <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink-surface bg-paper text-ink">

              <Camera size={15} />

            </span>

            <input

              type="file"

              accept="image/*"

              onChange={handleImage}

              className="sr-only"

            />

          </label>

          <div>

            <p className="font-semibold">Profile picture</p>

            <p className="text-sm text-muted">

              A clear photo or logo. Under 2MB.

            </p>

            {errors.avatar && (

              <p className="mt-1 text-sm text-red-400">

                {errors.avatar}

              </p>

            )}

          </div>

        </section>

        {/* Name and username */}

        <section className="space-y-5">

          <div>

            <label

              htmlFor="displayName"

              className="mb-2 block text-sm font-semibold"

            >

              Display name

            </label>

            <input

              id="displayName"

              type="text"

              value={displayName}

              onChange={(e) => handleNameChange(e.target.value)}

              placeholder="e.g. Nelson Ade"

              maxLength={40}

              className={inputClass(errors.displayName)}

            />

            {errors.displayName && (

              <p className="mt-1.5 text-sm text-red-400">

                {errors.displayName}

              </p>

            )}

          </div>

          <div>

            <label

              htmlFor="username"

              className="mb-2 block text-sm font-semibold"

            >

              Your page link

            </label>

            <div className="flex items-center rounded-2xl border border-ink-border bg-ink focus-within:border-brand">

              <span className="pl-4 text-sm text-muted">

                doMeSmallThing.app/

              </span>

              <input

                id="username"

                type="text"

                value={username}

                onChange={(e) => handleUsernameChange(e.target.value)}

                placeholder="yourname"

                maxLength={30}

                className="min-w-0 flex-1 bg-transparent py-3.5 pr-4 text-base text-paper placeholder:text-muted focus:outline-none"

              />

            </div>

            {errors.username ? (

              <p className="mt-1.5 text-sm text-red-400">

                {errors.username}

              </p>

            ) : (

              <p className="mt-1.5 text-xs text-muted">

                Letters and numbers only. This is the link you'll share.

              </p>

            )}

          </div>

          <div>

            <label

              htmlFor="category"

              className="mb-2 block text-sm font-semibold"

            >

              What do you do?

            </label>

            <select

              id="category"

              value={category}

              onChange={(e) => setCategory(e.target.value)}

              className={inputClass(errors.category)}

            >

              <option value="">Choose a category</option>

              {categories.map((item) => (

                <option key={item} value={item}>

                  {item}

                </option>

              ))}

            </select>

            {errors.category && (

              <p className="mt-1.5 text-sm text-red-400">

                {errors.category}

              </p>

            )}

          </div>

          <div>

            <div className="mb-2 flex items-center justify-between">

              <label

                htmlFor="bio"

                className="text-sm font-semibold"

              >

                Short bio

              </label>

              <span className="text-xs text-muted">

                {bio.length}/{MAX_BIO}

              </span>

            </div>

            <textarea

              id="bio"

              rows={4}

              value={bio}

              onChange={(e) => setBio(e.target.value.slice(0, MAX_BIO))}

              placeholder="Tell people what you create and why their support matters."

              className={`${inputClass(errors.bio)} resize-none`}

            />

            {errors.bio && (

              <p className="mt-1.5 text-sm text-red-400">

                {errors.bio}

              </p>

            )}

          </div>

        </section>

        {/* Social links */}

        <section className="space-y-5">

          <div>

            <h2 className="text-lg font-semibold">

              Social links

            </h2>

            <p className="text-sm text-muted">

              Optional. Add the places where people can find you.

            </p>

          </div>

          {[

            {

              key: "instagram",

              label: "Instagram",

              placeholder: "username",

            },

            {

              key: "x",

              label: "X (Twitter)",

              placeholder: "username",

            },

            {

              key: "youtube",

              label: "YouTube",

              placeholder: "channel name",

            },

            {

              key: "website",

              label: "Website",

              placeholder: "yoursite.com",

            },

          ].map((item) => (

            <div key={item.key}>

              <label

                htmlFor={item.key}

                className="mb-2 block text-sm font-semibold"

              >

                {item.label}

              </label>

              <input

                id={item.key}

                type="text"

                value={socials[item.key]}

                onChange={(e) =>

                  setSocials((s) => ({

                    ...s,

                    [item.key]: e.target.value,

                  }))

                }

                placeholder={item.placeholder}

                className="input-field"

              />

            </div>

          ))}

        </section>

        <button

          type="submit"

          disabled={saving}

          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"

        >

          <Check size={18} />

          {saving ? "Creating your page..." : "Create my page"}

        </button>

      </form>

    </div>

  );

}