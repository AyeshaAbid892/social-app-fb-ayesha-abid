<p align="center">
  <img src="./docs/readme-header.svg" alt="SocialApp — Facebook-Inspired Social Media Platform" width="100%" />
</p>

<br/>
<p align="center">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Responsive-Design-38B2AC?style=for-the-badge&logo=google-chrome&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Complete-a855f7?style=for-the-badge&logo=checkmarx&logoColor=white" />
</p>
<br/>
<p align="center">
  <img src="https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white" height="24"/>
  <img src="https://img.shields.io/badge/Context_API-149ECA?style=for-the-badge&logo=react&logoColor=white" height="24"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" height="24"/>
  <img src="https://img.shields.io/badge/localStorage-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" height="24"/>
  <img src="https://img.shields.io/badge/No_Backend-Zero_DB-6b7280?style=for-the-badge&logo=databricks&logoColor=white" height="24"/>
  <img src="https://img.shields.io/badge/AI_Assisted-Claude-ff9a3c?style=for-the-badge&logo=anthropic&logoColor=white" height="24"/>
</p>
<br/>

<p align="center">
  <em>A single-page, backend-free social media platform built for the MERN Stack + AI Engineering Bootcamp React Assignment.</em>
</p>

---

###  Live Demo + Loom Video 

| Requirement | Status |
|---|---|
| |
| Live demo link | [[Live Demo](https://social-app-ayesha-abid.vercel.app)] |
| Loom video link | [[Live Demo](https://www.loom.com/share/3e54eefec86a4bf2b74fe7f6380817f4)] |

<img width="1379" height="702" alt="image" src="https://github.com/user-attachments/assets/62cfc84c-5396-4b40-969b-f9ac14b51c63" />






## Table of Contents

<table>
<tr>
<td valign="top" width="50%">

**Getting Started**
- [1. Overview](#1-overview)
- [2. Requirement Compliance Matrix](#2-requirement-compliance-matrix)
- [3. Tech Stack](#3-tech-stack)
- [4. Live Demo](#4-live-demo)
- [5. Screenshots](#5-screenshots)
- [6. How to Run Locally](#6-how-to-run-locally)
- [7. Architecture & Folder Structure](#7-architecture--folder-structure)
- [8. Data Model — localStorage Schema](#8-data-model--localstorage-schema)
- [9. Route Map](#9-route-map)

</td>
<td valign="top" width="50%">

**Deep Dive**
- [10. Authentication Flow, Step by Step](#10-authentication-flow-step-by-step)
- [11. Page-by-Page Walkthrough](#11-page-by-page-walkthrough)
- [12. Reusable Component API](#12-reusable-component-api)
- [13. Custom Hooks](#13-custom-hooks)
- [14. Bonus Features Implemented](#14-bonus-features-implemented)
- [15. Code Quality & Engineering Practices](#15-code-quality--engineering-practices)
- [16. Known Limitations](#16-known-limitations)
- [17. What I Learned](#17-what-i-learned)

</td>
</tr>
</table>

---

<img width="1382" height="654" alt="image" src="https://github.com/user-attachments/assets/982bd7e9-5dd8-44e3-b946-b451f837c653" />




## 1. Overview

>**SocialApp** is a Facebook-inspired social media platform built entirely with **React on the frontend — no backend, no Firebase, no Supabase, no external database.** Every piece of data (users, posts, comments, likes, friends, notifications, stories, bookmarks) lives in the browser's `localStorage` and is read/written through a single, centralized storage layer (`src/utils/storage.js`).

>The project satisfies every requirement in the assignment brief — authentication, a public feed, full post CRUD with draft/publish states, likes and comments, public profiles, a protected dashboard, and a reusable component library — and then goes further with a set of optional, self-contained modules (stories, a friends system, notifications, dark mode, global search, and more) that were built to practice real product-engineering patterns beyond the minimum spec.



<img width="1378" height="701" alt="image" src="https://github.com/user-attachments/assets/bd773420-49ee-4c42-9672-de9e58af50ff" />

## 2. Requirement Compliance Matrix

>This is the section to read first. Every row maps directly to a line item in the assignment PDF.

## Core Setup

| Requirement | Status | Where |
|---|---|---|
| React (Vite) project foundation | ✅ | `vite.config.js`, `package.json` |
| React Router v6+ for navigation, dynamic routes, protected routes | ✅ | `src/App.jsx` (using v7, backward-compatible with the v6 API taught in class) |
| Tailwind CSS for all styling | ✅ | `tailwind.config.js`, `src/index.css`, utility classes throughout |
| React Hook Form for all forms | ✅ | Login, Signup, Create/Edit Post, Profile Settings all use `useForm` |
| Context API for auth state | ✅ | `src/context/AuthContext.jsx` |
| `localStorage` for all data | ✅ | `src/utils/storage.js` — nothing touches `localStorage` directly outside this file |
| `clsx` for conditional classNames | ✅ | Used in `Button.jsx`, `Badge.jsx`, `Toaster.jsx`, and others |
| `React.lazy` + `Suspense` for code-splitting | ✅ | Every route in `App.jsx` is `lazy()`-loaded inside one `Suspense` boundary — confirmed by `npm run build` producing a separate chunk per page |
| No Bootstrap / MUI / Ant / jQuery / backend / external DB | ✅ | Verified — none of these appear anywhere in `package.json` or the source |

<img width="1383" height="609" alt="image" src="https://github.com/user-attachments/assets/e8c53efe-9f5c-46dd-baf2-d75ed1e2869b" />

## Auth (10 marks)

| Requirement | Status |
|---|---|
| Signup: name/email/password validation, duplicate-email check | ✅ |
| Signup creates the account, then sends the user to `/login` | ✅ |
| Login: email + password match, inline "Invalid email or password" error | ✅ |
| Logout clears session | ✅ |
| Session persists across a page refresh | ✅ (`useState(() => storage.getCurrentUser())` on init) |

<img width="1376" height="654" alt="image" src="https://github.com/user-attachments/assets/e5d75ab0-c22f-46a2-92b2-f4af466f620c" />

<img width="1380" height="595" alt="image" src="https://github.com/user-attachments/assets/287f3ae0-3c98-41bc-b66e-bb04e7925e2e" />


## Feed Page (8 marks)

| Requirement | Status |
|---|---|
| Shows only `isPublic: true` and `isDraft: false` posts, newest first | ✅ |
| Post card shows avatar, name, image, description, like/comment counts, timestamp | ✅ |
| Clicking a card opens Post Detail; clicking author opens Profile | ✅ |
| Guests clicking Like/Comment are redirected to `/login` with a message | ✅ |
| Navbar swaps Login/Signup for avatar + dashboard link when logged in | ✅ |
| Empty state: "No posts yet — be the first to share!" | ✅ |

## Post Creation (12 marks)

| Requirement | Status |
|---|---|
| Description required, minimum 10 characters | ✅ |
| Image upload with live preview + remove button | ✅ |
| Public/Private visibility control | ✅ |
| "Save as Draft" sets `isDraft: true`, clears the form, stays on the page | ✅ |
| "Publish" sets `isDraft: false`, redirects to the feed, post appears immediately | ✅ |

<img width="1382" height="618" alt="image" src="https://github.com/user-attachments/assets/0cfcecb2-b830-4213-b84b-cb1c2f0dd46e" />

<img width="1380" height="565" alt="image" src="https://github.com/user-attachments/assets/5c67d035-9094-4c2c-ba52-689682e25c7d" />


<img width="1381" height="668" alt="image" src="https://github.com/user-attachments/assets/ab270ffd-5693-4a42-b1fd-b02cc47a0ee6" />

## Post Management (10 marks)

| Requirement | Status |
|---|---|
| Dashboard lists **all** of the user's posts (public, private, draft) | ✅ |
| Status badge, like count, comment count, formatted date per row | ✅ |
| Edit / Delete / Public-Private-toggle actions per post | ✅ |
| Delete uses a **custom modal**, never the browser's `confirm()` | ✅ |
| Drafts show a "Publish" button | ✅ |
| Empty state: "You haven't created any posts yet…" | ✅ |

<img width="1384" height="381" alt="image" src="https://github.com/user-attachments/assets/afc8cf8a-824b-47a7-8e62-917c7c634637" />



## Post Detail (10 marks)

| Requirement | Status |
|---|---|
| Full post: author, description, image, formatted date | ✅ |
| Like/unlike toggle with live count; guests redirected to login | ✅ |
| All comments visible to everyone | ✅ |
| Add-comment box shown only when logged in; "Login to comment" otherwise | ✅ |
| Users can delete only their own comments | ✅ |
| "X Comments" counter above the list | ✅ |


<img width="1377" height="556" alt="image" src="https://github.com/user-attachments/assets/40ceba9e-2ca3-417d-8e61-5d743bfac03f" />

<img width="1381" height="671" alt="image" src="https://github.com/user-attachments/assets/3bf33500-ab07-4980-82a1-a5f4f740cf63" />





## Profile Page (8 marks)

| Requirement | Status |
|---|---|
| Cover image (or gradient fallback), avatar, name, bio, location, joined date | ✅ |
| Shows only that user's **public, published** posts | ✅ |
| "Edit Profile" button shown only to the profile owner, linking to `/dashboard/settings` | ✅ |
| Empty state: "No public posts yet" | ✅ |

<img width="1378" height="670" alt="image" src="https://github.com/user-attachments/assets/b4858a8e-5638-4f96-83ec-e701af3071e3" />


## Profile Settings (7 marks)

| Requirement | Status |
|---|---|
| Pre-filled name (required), bio (optional, 150-char live counter), location | ✅ |
| Avatar upload with live preview | ✅ |
| Save updates `localStorage` **and** `AuthContext`, so the navbar updates instantly, no reload | ✅ |
| Success message: "Profile updated successfully" | ✅ |

<img width="1378" height="708" alt="image" src="https://github.com/user-attachments/assets/ca2e4dd7-b74a-4595-a2e5-d2922450b989" />

## Protected Routes (5 marks)

| Requirement | Status |
|---|---|
| `/dashboard/*` inaccessible without login → redirects to `/login` | ✅ |
| Already-logged-in users hitting `/login` or `/signup` are redirected to `/dashboard` | ✅ |

## Code Quality (10 marks)

| Requirement | Status |
|---|---|
| Reusable `Button`, `Input`, `Modal`, `Avatar`, `Badge`, `PostCard`, `CommentSection` with the exact prop contracts specified | ✅ |
| Custom hooks (`useAuth`, `usePosts`, `useLocalStorage`, and more) | ✅ |
| No `var` anywhere — `const`/`let` only | ✅ (verified with a project-wide search) |
| No array-index used as a React `key` in any required component | ✅ |
| No direct state mutation (`.push()` on state arrays) — always `[...arr, item]` | ✅ |
| No raw HTML strings stored in `localStorage` — plain data objects only | ✅ |

## Tailwind CSS (5 marks)

| Requirement | Status |
|---|---|
| Consistent, professional styling | ✅ — single `brand` color scale defined once in `tailwind.config.js` and reused everywhere |
| Responsive on mobile and desktop | ✅ — mobile-first utility classes, responsive nav/sidebar behavior |
| Dark mode | ✅ (bonus — `dark:` variants throughout, toggle persists) |

<img width="1379" height="662" alt="image" src="https://github.com/user-attachments/assets/1cb905dd-de47-4275-8b69-b4349ded29af" />


<img width="1375" height="705" alt="image" src="https://github.com/user-attachments/assets/cfc81a32-4c8d-412b-aeb1-ea1ebea1fc9c" />



## 2. Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI library |
| Vite | 8 | Build tool / dev server |
| React Router | 7 (v6-style API) | Routing, nested routes, protected routes |
| Tailwind CSS | 3 | Utility-first styling, dark mode |
| React Hook Form | 7 | Form state, validation |
| Context API | — | Global auth state |
| clsx | 2 | Conditional className composition |
| localStorage | Browser native | The entire "database" |

<img width="1387" height="709" alt="image" src="https://github.com/user-attachments/assets/477c9801-ff61-4271-a3eb-8d078a4f32b6" />


## 3. How to Run Locally

```bash
git clone <your-repo-url>
cd social-app
npm install
npm run dev
```

>The app opens at `http://localhost:5173`. No environment variables, API keys, or backend services are required — it runs fully offline once dependencies are installed.

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint       # run oxlint across src/
```

<img width="1375" height="583" alt="image" src="https://github.com/user-attachments/assets/0b319854-da1b-4a46-ba9b-5766e578a483" />

## 4. Architecture & Folder Structure

```
social-app/
├── src/
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, sidebar, mega-menu
│   │   ├── post/           # PostCard, PostForm, PostActions, CommentSection
│   │   ├── profile/        # ProfileHeader, AboutSection
│   │   ├── routing/        # RequireAuth, RedirectIfAuthed guards
│   │   ├── stories/         # Bonus: stories bar + viewer
│   │   ├── friends/          # Bonus: friend request widgets
│   │   ├── notifications/     # Bonus: notification list
│   │   └── ui/                 # Button, Input, Modal, Avatar, Badge, Toaster
│   ├── context/
│   │   └── AuthContext.jsx    # signup, login, logout, updateCurrentUser
│   ├── hooks/
│   │   ├── useAuth.js          # useContext(AuthContext) shortcut
│   │   ├── usePosts.js          # centralized post/like/comment/bookmark CRUD
│   │   ├── useLocalStorage.js    # generic state-synced-to-storage hook
│   │   ├── useFriends.js          # bonus: friend graph operations
│   │   ├── useNotifications.js     # bonus: notification operations
│   │   └── useStories.js            # bonus: story lifecycle + 24h expiry
│   ├── pages/
│   │   ├── FeedPage.jsx, LoginPage.jsx, SignupPage.jsx,
│   │   │   PostDetailPage.jsx, ProfilePage.jsx, NotFoundPage.jsx …
│   │   └── dashboard/
│   │       ├── DashboardLayout.jsx, PostsDashboard.jsx,
│   │       │   CreatePost.jsx, EditPost.jsx, ProfileSettings.jsx
│   ├── utils/
│   │   ├── storage.js      # the single gateway to localStorage
│   │   ├── helpers.js       # generateId, formatDate, etc.
│   │   └── toastBus.js       # tiny pub-sub for toast notifications
│   ├── App.jsx              # every route, all lazy-loaded
│   └── main.jsx               # BrowserRouter + AuthProvider root
├── docs/                       # README banner assets
├── tailwind.config.js
└── vite.config.js
```

<img width="1380" height="690" alt="image" src="https://github.com/user-attachments/assets/2db469cc-0c77-4d40-8c1e-25f163e54947" />


**Design principle:** 
>every component that needs data calls a **hook** (`usePosts`, `useAuth`, …), never `localStorage` directly. Every hook calls **`storage.js`**, never `localStorage` directly. This one-way dependency chain (`component → hook → storage.js → localStorage`) is what keeps the codebase testable and makes it trivial to swap `localStorage` for a real API later — only `storage.js` would need to change.

## 5. Data Model — localStorage Schema

```js
// Key: 'users'
{
  id: 'usr_1703001234_abc',
  name: 'Asad Khan',
  email: 'asad@test.com',
  password: 'Password123',   // demo-only — see Known Limitations
  bio: 'React developer from Lahore',
  location: 'Lahore, Pakistan',
  avatar: 'data:image/jpeg;base64,...',
  coverImage: 'data:image/jpeg;base64,...',
  joinedAt: '2025-01-15T10:00:00Z',
  onboarded: true,
}

// Key: 'posts'
{
  id: 'post_1703001234_xyz',
  authorId: 'usr_1703001234_abc',
  description: 'Hello everyone!',
  image: 'data:image/jpeg;base64,...',
  isPublic: true,
  isDraft: false,
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T10:00:00Z',
}

// Key: 'comments'
{ id, postId, authorId, text, createdAt }

// Key: 'likes'
{ id, postId, userId, createdAt }
```

>Bonus modules add their own namespaced keys the same way (`friends`, `friendRequests`, `notifications`, `stories`, `bookmarks`) — all read/written exclusively through `storage.js`.

<img width="1379" height="672" alt="image" src="https://github.com/user-attachments/assets/b9367fae-af7a-42a5-8628-3591d6dfec3d" />

## 6. Route Map

| Route | Access | Page |
|---|---|---|
| `/` | Public | FeedPage |
| `/login` | Public (redirects to `/dashboard` if authed) | LoginPage |
| `/signup` | Public (redirects to `/dashboard` if authed) | SignupPage |
| `/posts/:postId` | Public | PostDetailPage |
| `/profile/:userId` | Public | ProfilePage |
| `/dashboard` | Protected | DashboardLayout (sidebar shell) |
| `/dashboard/posts` | Protected | PostsDashboard |
| `/dashboard/create` | Protected | CreatePost |
| `/dashboard/edit/:postId` | Protected | EditPost |
| `/dashboard/settings` | Protected | ProfileSettings |
| `*` | Public | NotFoundPage (404) |

<img width="1379" height="492" alt="image" src="https://github.com/user-attachments/assets/4b9fefea-9d48-40ca-92c2-a15dc4064fbe" />


## 7. Authentication Flow, Step by Step

>This is the exact trace an instructor will ask for in Q&A:

>1. **Signup** — `AuthContext.signup()` checks `storage.getUsers()` for a matching email. If none exists, it builds a new user object with `generateId('usr')`, appends it to the `users` array, and calls `storage.setUsers()`. **It does not start a session.** The person is routed to `/login`.
>2. **Login** — `AuthContext.login()` finds a user in `storage.getUsers()` by exact email + password match. If found, the password field is stripped (`sanitizeUser`), the safe object is written to `storage.setCurrentUser()` and to the `currentUser` state, and the promise resolves with that user.
>3. **First-time routing** — `LoginPage` checks the returned user's `onboarded` flag. If it's `false` (first login after signup), the person is sent to `/onboarding` to finish their profile; afterwards `onboarded` is set to `true`. Returning users skip straight to their intended destination (or `/`).
>4. **Persistence** — `AuthContext` initializes its `currentUser` state with `useState(() => storage.getCurrentUser())`, so a page refresh re-hydrates the session instantly from `localStorage` with no flash of "logged out" state.
>5. **Logout** — clears both the `currentUser` state and the `currentUser` key in `localStorage`.
>6. **Route protection** — `RequireAuth` (wrapping every `/dashboard/*` route) reads `isAuthenticated` from `useAuth()`. If false, it renders `<Navigate to="/login" state={{ from: location }} />`, which is how `LoginPage` knows where to send the person back to after they log in.

## 8. Page-by-Page Walkthrough

>- **Feed (`/`)** — pulls all posts via `usePosts()`, filters to `isPublic && !isDraft`, sorts newest-first, renders `<PostCard>` per post. Includes a bonus live search bar filtering by description.
>- **Login / Signup** — `react-hook-form` driven, with the exact validation rules from the spec (email format, 6-char password on login; 8-char + uppercase + number on signup, confirmed via `watch()`).
>- **Post Detail** — loads one post by `:postId`, renders `<PostActions>` for like/unlike and `<CommentSection>` for the comment thread, including per-comment ownership checks for the delete button.
>- **Profile** — resolves `:userId`, shows their profile card plus only their public/published posts; shows "Edit Profile" only when `currentUser.id === userId`.
>- **Dashboard → My Posts** — the full CRUD table: status badges, edit/delete/toggle actions, publish-from-draft button, custom delete-confirmation modal.
>- **Dashboard → Create/Edit Post** — shared `<PostForm>` component; Create resets itself after a draft save, Edit pre-fills from the existing post and redirects away if the current user isn't the owner.
>- **Dashboard → Settings** — pre-filled profile form with a live 150-character bio counter and avatar preview; writes through `updateCurrentUser()` so the navbar reflects changes with zero reloads.

<img width="1384" height="647" alt="image" src="https://github.com/user-attachments/assets/18dc2282-d8ed-4adb-a992-514f7a12d875" />

## 8. Reusable Component API

| Component | Key Props |
|---|---|
| `Button` | `variant` (primary/secondary/danger/ghost), `size` (sm/md/lg), `isLoading`, `disabled` |
| `Input` | `label`, `error`, `type`, plus the full `register()` spread from React Hook Form |
| `Avatar` | `src`, `name`, `size` (sm=32px/md=48px/lg=80px) — falls back to a colored initial |
| `Modal` | `isOpen`, `onClose`, `title` — overlay click and `Escape` both close it |
| `Badge` | `variant` (draft/public/private) |
| `PostCard` | `post` — resolves the author internally and renders the full card |
| `CommentSection` | `postId` — owns its own comment list, add, and delete logic |

## 9. Custom Hooks

>- **`useAuth()`** — thin `useContext(AuthContext)` wrapper.
>- **`usePosts()`** — single source of truth for post/like/comment/bookmark CRUD. Uses an internal `version` counter as a cache-buster so every consumer re-renders the instant any post changes, without needing a global store library.
>- **`useLocalStorage(key, initialValue)`** — generic `useState`-like hook that mirrors its value into `localStorage` automatically.
>- **`useFriends`, `useNotifications`, `useStories`** — bonus modules following the exact same pattern as `usePosts`, for consistency across the codebase.

<img width="1380" height="614" alt="image" src="https://github.com/user-attachments/assets/08caa29d-8c71-4107-b166-f3983ed7d189" />

## 10. Bonus Features Implemented

>All 6 optional add-ons from the assignment are done (only 5 were required):

>1. **Search Posts on Feed** — real-time `.filter()` on every keystroke, "No results found for X" empty state.
>2. **Bookmark/Save Posts** — bookmark icon on every card, a "Saved Posts" view in the dashboard.
>3. **Dark Mode** — `dark:` classes throughout, toggle persists in `localStorage`.
>4. **Character Counter** — live count on the post description, turns orange at 400 and red at 480, submit disabled at 500+.
>5. **Image Preview Before Upload** — `FileReader`-based preview + remove button on both Create and Edit.
>6. **Delete Your Own Comments** — inline "Are you sure? Yes / No" confirmation, not the browser's `confirm()`.

>Beyond the required bonus list, the project also includes (explicitly out of scope for grading, listed here only for transparency): a friends system, notifications, 24-hour stories, global search, and a settings hub. These are scaffolded behind the same `RequireAuth` guard and don't interfere with any graded requirement.

<img width="1384" height="627" alt="image" src="https://github.com/user-attachments/assets/ce97ee92-057e-49ee-ab17-e87602bec8e6" />

## 11. Code Quality & Engineering Practices

>- **Single data gateway** — `storage.js` is the only file that touches `window.localStorage`. Every hook and component goes through it.
>- **No prop drilling** — auth state via Context; post/social state via dedicated hooks.
>- **No index-as-key, no direct state mutation, no `var`** — verified by a project-wide search, not just spot-checked.
>- **Clean lint pass** — `npx oxlint src` returns **0 errors** (a small number of intentional `exhaustive-deps` notices on cache-buster dependencies remain — a well-known, deliberate pattern, not a bug).
>- **Clean production build** — `npm run build` completes with no warnings besides Vite's own plugin-timing notice, and correctly emits a separate chunk per lazy-loaded route.
>- **Consistent design tokens** — a single `brand` color scale in `tailwind.config.js`, reused everywhere instead of one-off hex values.

<img width="1381" height="623" alt="image" src="https://github.com/user-attachments/assets/652a3a1c-f33c-4dd5-b2ba-a0dc789d84b5" />

## 12. Known Limitations

>Being upfront about what a real backend (and more production hardening) would add:

>- **Passwords are stored in plain text in `localStorage`.** This is inherent to a "no backend" assignment — there's no server to hash against — but it is not how authentication should ever work in a real product.
>- **No automated tests.** There's no Jest/Vitest/React Testing Library suite yet. The assignment doesn't require one, but a production codebase at this size would have unit tests for `storage.js` and the hooks, plus a few integration tests for the auth flow.
>- **No TypeScript.** The project is plain JS/JSX. Prop shapes are documented in this README and via clear prop names, but there's no compile-time enforcement.
>- **No CI pipeline.** Linting and building are manual (`npm run lint`, `npm run build`); there's no GitHub Actions workflow running them automatically on push.
>- **`localStorage` has real limits** — roughly 5–10MB per origin, and base64-encoded images can eat that quickly with heavy use. A real backend with object storage (S3, Cloudinary, etc.) would be the fix.
>- **No pagination** — the feed loads every public post at once. Fine for a demo dataset, not for production scale.

## 13. What I Learned

>Building this project end-to-end forced me to think about state ownership in a way that copy-pasting tutorial code never does. The biggest shift was realizing that `localStorage` isn't just "the database" — it's a synchronous, single-threaded API with no built-in reactivity, so every hook that reads from it needs its own strategy for telling React "something changed, re-render." I settled on a simple version-counter pattern in `usePosts` rather than reaching for a state-management library, and it taught me a lot about *why* libraries like Zustand or Redux exist in the first place — they're solving exactly this problem at scale. React Hook Form's `watch()` for the password-confirmation check was another small but important lesson in avoiding controlled-input boilerplate. Protected routing with `RequireAuth` and the `location.state.from` redirect-back pattern made React Router's data flow click in a way it hadn't before. Overall, the hardest part wasn't any single feature — it was resisting the urge to let one component do too much, and instead keeping the `component → hook → storage.js` chain honest all the way through.

---

<div align="center">

**✦ Author ✦**

**Your Name**
🐙 GitHub: [@your-username](https://github.com/AyeshaAbid892)
💼 LinkedIn: [your-profile](https://www.linkedin.com/in/ayesha-abid33/)
📧 Email: ayeshaa.abid33@gmail.com

---

![Made with React](https://img.shields.io/badge/Made%20with-React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Styled with Tailwind](https://img.shields.io/badge/Styled%20with-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Powered by JS](https://img.shields.io/badge/Powered%20by-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Routed with React Router](https://img.shields.io/badge/Routed%20with-React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![AI Assisted](https://img.shields.io/badge/AI%20Assisted-Claude-a855f7?style=for-the-badge&logo=anthropic&logoColor=white)

---

<p align="center">
  <img src="./docs/readme-footer.svg" alt="SocialApp footer" width="100%" />
</p>
