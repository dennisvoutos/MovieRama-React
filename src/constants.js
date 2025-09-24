// App Configuration
export const APP_CONFIG = {
  title: "Find your next movie / series here!",
  appName: "MovieRama",
};

// TMDb API Configuration
export const API_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  IMAGE_BASE_URL: "https://image.tmdb.org/t/p",
  AUTH_HEADER:
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2Y2VmMjE5MDhmMTVlOGUyNGU2YTRjNjBlNGFhNGFmZCIsIm5iZiI6MTc1Nzc2NTE3NC4xMTksInN1YiI6IjY4YzU1ZTM2OTQ3OTE5MmE0MTRjYTJhNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OpBc2X7Xrdyun73I8-uZKCA-ObLB7ORpKXipw_e2UXI",
};

// API Endpoints
export const ENDPOINTS = {
  // Movies
  DISCOVER_MOVIES: "/discover/movie",
  MOVIE_DETAILS: "/movie",
  MOVIE_NOW_PLAYING: "/movie/now_playing",
  MOVIE_POPULAR: "/movie/popular",
  MOVIE_TOP_RATED: "/movie/top_rated",
  MOVIE_UPCOMING: "/movie/upcoming",
  MOVIE_VIDEOS: (movieId) => `/movie/${movieId}/videos`,
  MOVIE_REVIEWS: (movieId) => `/movie/${movieId}/reviews`,
  MOVIE_SIMILAR: (movieId) => `/movie/${movieId}/similar`,
  MOVIE_CREDITS: (movieId) => `/movie/${movieId}/credits`,

  // TV Series
  DISCOVER_TV: "/discover/tv",
  TV_DETAILS: "/tv",
  TV_POPULAR: "/tv/popular",
  TV_TOP_RATED: "/tv/top_rated",
  TV_ON_THE_AIR: "/tv/on_the_air",
  TV_AIRING_TODAY: "/tv/airing_today",
  TV_VIDEOS: (tvId) => `/tv/${tvId}/videos`,
  TV_REVIEWS: (tvId) => `/tv/${tvId}/reviews`,
  TV_SIMILAR: (tvId) => `/tv/${tvId}/similar`,
  TV_CREDITS: (tvId) => `/tv/${tvId}/credits`,

  // Search
  SEARCH_MULTI: "/search/multi",
  SEARCH_MOVIE: "/search/movie",
  SEARCH_TV: "/search/tv",
  SEARCH_PERSON: "/search/person",

  // Genres
  MOVIE_GENRES: "/genre/movie/list",
  TV_GENRES: "/genre/tv/list",

  // Trending
  TRENDING_ALL: "/trending/all/day",
  TRENDING_MOVIES: "/trending/movie/day",
  TRENDING_TV: "/trending/tv/day",
  TRENDING_PEOPLE: "/trending/person/day",
};

// Image Sizes
export const IMAGE_SIZES = {
  POSTER: {
    W92: "w92",
    W154: "w154",
    W185: "w185",
    W342: "w342",
    W500: "w500",
    W780: "w780",
    ORIGINAL: "original",
  },
  BACKDROP: {
    W300: "w300",
    W780: "w780",
    W1280: "w1280",
    ORIGINAL: "original",
  },
  PROFILE: {
    W45: "w45",
    W185: "w185",
    H632: "h632",
    ORIGINAL: "original",
  },
};

// Default parameters
export const DEFAULT_PARAMS = {
  language: "en-US",
  include_adult: false,
  page: 1,
};

// Menu Categories
export const MENU_CATEGORIES = {
  MOVIES: "movies",
  TV_SERIES: "tv-series",
  NOW_PLAYING: "now-playing",
  BEST_OF: "best-of",
};

// Menu Items Configuration
export const MENU_ITEMS = [
  {
    key: "movies",
    label: "Movies",
    icon: "VideoCameraOutlined",
  },
  {
    key: "tv-series",
    label: "TV Series",
    icon: "PlaySquareOutlined",
  },
  {
    key: "now-playing",
    label: "Now Playing in Theaters",
    icon: "FireOutlined",
  },
  {
    key: "best-of",
    label: "Best Of",
    icon: "TrophyOutlined",
  },
];

// Sort Options
export const SORT_OPTIONS = {
  POPULARITY_DESC: "popularity.desc",
  POPULARITY_ASC: "popularity.asc",
  VOTE_AVERAGE_DESC: "vote_average.desc",
  VOTE_AVERAGE_ASC: "vote_average.asc",
  RELEASE_DATE_DESC: "release_date.desc",
  RELEASE_DATE_ASC: "release_date.asc",
  REVENUE_DESC: "revenue.desc",
  REVENUE_ASC: "revenue.asc",
};

// Best Of Categories
export const BEST_OF_CATEGORIES = {
  TOP_RATED_MOVIES: "top_rated_movies",
  TOP_RATED_TV: "top_rated_tv",
  TRENDING_TODAY: "trending_today",
  TRENDING_WEEK: "trending_week",
};

// Best Of Radio Options
export const BEST_OF_OPTIONS = [
  {
    label: "Top Movies",
    value: "top_rated_movies",
    description: "Highest rated movies of all time",
  },
  {
    label: "Top TV Series",
    value: "top_rated_tv",
    description: "Highest rated TV series of all time",
  },
  {
    label: "Trending Today",
    value: "trending_today",
    description: "Most popular content today",
  },
  {
    label: "Trending This Week",
    value: "trending_week",
    description: "Most popular content this week",
  },
];

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  API_ERROR: "Failed to fetch data from TMDb API.",
  NOT_FOUND: "Content not found.",
  RATE_LIMIT: "Too many requests. Please try again later.",
  GENERIC_ERROR: "Something went wrong. Please try again.",
};

// Loading States
export const LOADING_STATES = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
};

// Pagination
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGES: 500, // TMDb API limit
};
