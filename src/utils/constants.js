import userAvatar from "../assets/User-Avatar.png";

export const USER_AVATAR = userAvatar;

export const LOGO =
  "https://cdn.cookielaw.org/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";

export const BG_URL =
  "https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg";

export const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer '+ import.meta.env.VITE_TMDB_KEY
  }
};

// Which movie may be used as the Background Trailer
export const BACK_TRAILER_FILTER = {
  allowAdult: false, // false = skip movies TMDB flags as adult
  genreId: 16,     // null = any genre. 16 = Animation, 10751 = Family
};

export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500";

export const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";
