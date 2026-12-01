import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
import { useSelector } from "react-redux";
import { LOGO } from "../utils/constants";

// Maps a router error to the copy shown on screen
const getErrorContent = (error) => {
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return {
        code: "404",
        title: "This page isn't available",
        message:
          "The link may be broken, or the page may have been moved. Go back to the home page to keep watching.",
      };
    }
    if (error.status === 401 || error.status === 403) {
      return {
        code: String(error.status),
        title: "You can't open this page",
        message: "Sign in with an account that has access, then try again.",
      };
    }
    return {
      code: String(error.status),
      title: "We couldn't load this page",
      message: "Reload the page. If it keeps happening, try again in a few minutes.",
    };
  }

  return {
    code: "Error",
    title: "Something went wrong",
    message: "Reload the page. If it keeps happening, sign out and sign in again.",
  };
};

const Error = () => {
  const error = useRouteError();
  const user = useSelector((store) => store.user);

  const { code, title, message } = getErrorContent(error);

  // Signed-in users go to /browse, everyone else to the sign-up page
  const homePath = user ? "/browse" : "/";

  // Technical detail for unexpected errors only (helps while developing)
  const detail =
    !isRouteErrorResponse(error) && error?.message ? error.message : null;

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-black text-white"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 45% at 50% 38%, rgba(229,9,20,0.22), transparent 70%)",
      }}
    >
      {/* Logo */}
      <header className="px-8 py-4 border-b border-white/10">
        <Link to={homePath} aria-label="Go to home">
          <img className="w-36 md:w-44" src={LOGO} alt="Netflix" />
        </Link>
      </header>

      <main
        role="alert"
        className="mx-auto flex min-h-[calc(100vh-80px)] w-11/12 max-w-2xl flex-col items-center justify-center pb-16 text-center"
      >
        {/* The one big element: the status code */}
        <p
          className="select-none font-black leading-none tracking-tighter text-[#e50914] text-[7rem] sm:text-[10rem] md:text-[13rem]"
          style={{ textShadow: "0 0 60px rgba(229,9,20,0.45)" }}
        >
          {code}
        </p>

        <h1 className="mt-4 text-3xl font-bold md:text-5xl">{title}</h1>

        <p className="mt-4 max-w-md text-base text-gray-300 md:text-lg">
          {message}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            to={homePath}
            className="rounded bg-[#e50914] px-8 py-3 text-lg font-semibold hover:bg-[#c11119] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Go to home
          </Link>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded border border-white/40 px-8 py-3 text-lg font-semibold hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Reload page
          </button>
        </div>

        {detail && (
          <p className="mt-10 max-w-full break-words rounded border border-white/10 bg-white/5 px-4 py-3 text-left font-mono text-xs text-gray-400">
            {detail}
          </p>
        )}
      </main>
    </div>
  );
};

export default Error;