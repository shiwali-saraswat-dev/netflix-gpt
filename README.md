# Netflix GPT

A Netflix-style web app built with React: sign up and sign in, browse movies with an auto-playing trailer, and search for movies with AI.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)

**Status:** Version 1.0, first release. More features are planned (see [Coming next](#coming-next)).  
**Live demo:** [Netflix-GPT]https://netflix-gpt-841f3.web.app/
**Repository:** https://github.com/shiwali-saraswat-dev/netflix-gpt

<!-- Add 2-3 screenshots in docs/screenshots/ -->
| Sign up | Browse | GPT Search | Hindi UI |
|---|---|---|---|
| ![Sign up](docs/screenshots/signup.png) | ![Browse](docs/screenshots/browse.png) | ![GPT Search](docs/screenshots/gpt-search.png) | ![Hindi UI](docs/screenshots/hindi.png) |

---

## Features

### Login and sign up
- Sign up and sign in forms with validation (email format and password strength)
- Firebase Authentication (email and password), with sign out
- Signed-in users go to the Browse page, and signed-out users are sent back to the login pages
- Update profile (display name and profile picture)

### Browse (after sign in)
- **Main movie:** a muted, auto-playing trailer in the background, with the movie's title and description
- **Secondary container:** rows of movie cards (Now Playing, Top Rated, Popular), using posters from the TMDB image CDN
- Header with the app logo, language select and profile menu

### GPT Search
- A search bar where you describe what you want to watch
- An AI model suggests movies, and each suggestion is looked up on TMDB and shown as a movie list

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

### Multi-language
- The interface is available in English and Hindi, with a language select in the header

### Responsive
- Works on phones and desktops

---

## Tech stack

| Area | Tools |
|---|---|
| UI | React, Vite, Tailwind CSS |
| State | Redux Toolkit (user, movie and GPT slices) |
| Routing | React Router |
| Authentication | Firebase Authentication |
| Movie data | TMDB API |
| AI search | Google Gemini API |
| Languages | react-i18next |

The course uses the OpenAI API for GPT search. This build uses Google Gemini instead, because it has a free tier.

---

## What I practiced

 Setting up a React project with Vite and Tailwind CSS
- Routing, protected pages and redirects based on login state
- Controlled forms, `useRef`, and form validation with regular expressions
- Showing validation errors under each field, like a server-side framework would
- Giving feedback with toast notifications (loading, then success or error)
- Firebase Authentication: sign up, sign in, sign out and profile update
- Listening to `onAuthStateChanged` and unsubscribing when the component unmounts
- Redux Toolkit: store, slices, and keeping server data in global state
- Fetching from the TMDB API and writing **custom hooks** (now playing, popular, top rated, trailer)
- Embedding a YouTube trailer as an auto-playing, muted background
- Building reusable components (movie list and movie card) and reusing them in GPT search
- Calling an LLM API and combining it with a second API
- Keeping API keys in `.env` and out of git
- Adding multi-language support, including translated messages
- Building a responsive layout with Tailwind

---

## Routes

| Path | Access | Page |
|---|---|---|
| `/` | Public | Sign up |
| `/login` | Public | Sign in |
| `/browse` | Signed-in only | Browse and GPT Search |
| `/profile` | Signed-in only | Manage profile |
| `*` | Any | Error page |

---

## Project structure

```
src/
  components/   Pages and UI (Header, Login, SignUp, Browse, Profile,
                MainContainer, SecondaryContainer, MovieList, MovieCard,
                GptSearch, Footer, Error...)
  hooks/        Custom hooks for TMDB data and the trailer
  utils/        Redux store and slices, Firebase setup, constants, validation
  i18n/         Language setup and translation files (English, Hindi)
  assets/       Images
  App.jsx       Redux provider, auth listener and routes
```

---

## Getting started

**Prerequisites:** Node.js 18+, a Firebase project, a TMDB account and a Google AI Studio key.

```bash
git clone https://github.com/shiwali-saraswat-dev/netflix-gpt.git
cd netflix-gpt
npm install
```

1. **Firebase:** create a project, enable **Email/Password** sign-in, and add your web app config to `src/utils/firebase.js`.
2. **Environment variables:** create a `.env` file in the project root (see below).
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

### Environment variables

Create a `.env` file in the project root. It is git-ignored, so your keys are never committed. Restart the dev server after changing it.

```
VITE_TMDB_KEY=your-tmdb-read-access-token
VITE_GEMINI_KEY=your-gemini-api-key
```

- `VITE_TMDB_KEY`: the **API Read Access Token** from your TMDB account settings
- `VITE_GEMINI_KEY`: from https://aistudio.google.com (**Get API key**)

---

## Known limitations

- Keys starting with `VITE_` are bundled into the browser code, so they are visible to anyone who opens DevTools. This is fine for a learning project, but a production app should call these APIs through a backend.
- Profile pictures use an image URL.

## Coming next

- [ ] Deploy to production
- [ ] Memoization and performance improvements
- [ ] More polish and features (watchlist, more languages, tests)

---

## Acknowledgements

- Built by following the **Namaste React** course (Netflix GPT project).
- This product uses the TMDB API but is not endorsed or certified by TMDB.
- Educational project. Not affiliated with Netflix.

## Author

**Shiwali Saraswat**, Full Stack Developer  
[LinkedIn](https://www.linkedin.com/in/shiwali-saraswat-dev/) · [GitHub](https://github.com/shiwali-saraswat-dev)