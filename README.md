# Netflix GPT

A Netflix-style streaming browser with **AI-powered movie search** and a **bilingual (English / Hindi) interface**. Users sign up, browse live movie data with an auto-playing trailer, and describe what they feel like watching to get AI recommendations.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![i18next](https://img.shields.io/badge/i18next-26A69A?logo=i18next&logoColor=white)

**Live demo:** <your-live-url>  
**Repository:** https://github.com/shiwali-saraswat-dev/netflix-gpt

<!-- Add 3-4 screenshots or a short GIF: it is the first thing recruiters look at -->
| Browse | GPT Search | Hindi UI |
|---|---|---|
| ![Browse](docs/screenshots/browse.png) | ![GPT Search](docs/screenshots/gpt-search.png) | ![Hindi](docs/screenshots/hindi.png) |

---

## Features

### Authentication and routing
- Email/password **sign up, sign in and sign out** with Firebase Authentication
- **Route guards:** `/browse` and `/profile` are private, `/` and `/login` are public, with automatic redirects both ways
- Waits for Firebase to restore the session before rendering routes, so a refresh on `/profile` never bounces a signed-in user away
- Form validation (email format, password strength) with translated error messages

### Browse
- **Hero banner** with a muted, auto-playing trailer plus the movie's title and description
- Trailer lookup falls back through the app language, then English, then the movie's original language, and finally to a backdrop image
- **Now Playing, Top Rated and Popular** rows from the TMDB API
- **Shimmer skeleton loaders** that match the real layout, so nothing jumps when data arrives

### GPT Search
- Describe a mood in plain language ("funny 90s Indian comedies") and an LLM suggests five movies
- Each title is looked up on TMDB, and the matching posters are shown in rows
- One-click suggestion chips and loading skeletons while searching

### Multi-language (English / Hindi)
- UI translated with **react-i18next**; the choice is saved in `localStorage`, and the browser language is detected on first visit
- **Movie data follows the language too:** TMDB requests use the selected language, and missing translations fall back to English
- Adding a language takes one JSON file and one line of config

### Profile management
- Update display name, avatar (with live preview and default-avatar fallback) and password
- Handles Firebase's "recent login required" case with a clear message
- Redux is kept in sync, so the header avatar updates instantly

### Quality
- Fully **responsive** (phone, tablet, desktop), including long Hindi text
- Accessibility basics: labelled inputs, `role="alert"` messages, `prefers-reduced-motion` support
- Custom error page for unknown URLs and router errors

---

## Tech stack

| Area | Tools |
|---|---|
| UI | React, Vite, Tailwind CSS v4 |
| State | Redux Toolkit (user, movie and GPT slices) |
| Routing | React Router (`createBrowserRouter`, route guards) |
| Auth | Firebase Authentication |
| Data | TMDB API (movies, trailers, search) |
| AI | Google Gemini API |
| i18n | i18next, react-i18next, browser language detector |
| Tooling | ESLint |

---

## Engineering highlights

- **Per-language caching in Redux.** Lists are stored as `{ "en-US": [...], "hi-IN": [...] }`. Switching back to a language already loaded makes no API call, and each response is saved under its own language key, so a slow response can never overwrite another language's data.
- **One generic data hook.** `useMovieList(endpoint, stateKey, action)` powers all three movie rows. Each public hook is a one-liner built on top of it.
- **Translation fallback.** The localized list and the English list are fetched together, and any empty title or description is filled from English.
- **Single auth listener.** `onAuthStateChanged` lives in one place with cleanup on unmount, and the router renders only after the first auth answer.
- **Validation returns translation keys, not strings,** so an error already on screen switches language live.
- **Loading states are explicit:** `undefined` means loading (shimmer), `[]` means loaded but empty, so a failed request never leaves a skeleton pulsing forever.

### GPT search flow

```mermaid
flowchart LR
  A[User query] --> B[Gemini API]
  B --> C[5 movie titles]
  C --> D[TMDB search for each title]
  D --> E[Redux gptSlice]
  E --> F[Movie rows]
```

---

## Routes

| Path | Access | Page |
|---|---|---|
| `/` | Public | Sign up |
| `/login` | Public | Sign in |
| `/browse` | Private | Browse and GPT Search |
| `/profile` | Private | Manage profile |
| `*` | Any | Error page |

---

## Project structure

```
src/
  components/    Header, Footer, Login, SignUp, Profile, Browse, MainContainer,
                 VideoTitle, VideoBackground, SecondaryContainer, MovieList,
                 MovieCard, GptSearch, GptSearchBar, GptMovieSuggestions,
                 Shimmer, MovieListShimmer, MainContainerShimmer,
                 ProtectedRoute, Error
  hooks/         useMovieList, useMoviesForLanguage, useNowPlayingMovies,
                 usePopularMovies, useTopRatedMovies, useMovieTrailer,
                 useTmdbLanguage
  i18n/          index.js, locales/en.json, locales/hi.json
  utils/         appStore, userSlice, movieSlice, gptSlice, firebase, gemini,
                 constants, validate, firebaseErrors
  assets/        default avatar
  App.jsx        Redux provider, auth listener, routes
```

---

## Getting started

**Prerequisites:** Node.js 18+, a Firebase project, a TMDB account and a Google AI Studio key.

```bash
git clone https://github.com/shiwali-saraswat-dev/netflix-gpt.git
cd netflix-gpt
npm install
```

1. **Firebase:** create a project, enable **Email/Password** sign-in, and paste your web app config into `src/utils/firebase.js`.
2. **Environment variables:** copy `.env.example` to `.env` and fill in your keys (see below).
3. Start the app:

```bash
npm run dev
```

The app runs at http://localhost:5173.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Environment variables

Create a `.env` file in the project root (it is git-ignored). Restart the dev server after changing it.

| Variable | Where to get it |
|---|---|
| `VITE_TMDB_KEY` | TMDB account settings, **API Read Access Token** |
| `VITE_GEMINI_KEY` | Google AI Studio, **Get API key** |

`.env.example`:

```
VITE_TMDB_KEY=your-tmdb-read-access-token
VITE_GEMINI_KEY=your-gemini-api-key
```

---

## Security notes and limitations

- **API keys are visible in the browser.** Vite bundles `VITE_` variables into client code. That is acceptable for a demo with low-risk keys, but a production version should route these calls through a small backend that keeps the keys private.
- Profile photos use an **image URL**; direct file upload would need Firebase Storage.
- Email changes are not supported on the profile page (Firebase requires re-verification).

## Roadmap

- [ ] Profile photo upload (Firebase Storage)
- [ ] Backend proxy for TMDB and Gemini keys
- [ ] Watchlist / favourites per user
- [ ] More languages
- [ ] Unit and component tests (Vitest, React Testing Library) and CI

---

## Acknowledgements

- Started from the **Namaste React** course's Netflix GPT project, then extended with the Vite migration, Gemini integration, localized movie data, per-language caching, shimmer loading and profile management.
- This product uses the TMDB API but is not endorsed or certified by TMDB.
- Educational project. Not affiliated with Netflix.

## Author

**Shiwali Saraswat**, Full Stack Developer  
[LinkedIn](<your-linkedin-url>) · [Portfolio](<your-portfolio-url>) · [GitHub](https://github.com/shiwali-saraswat-dev)