import {
  API_CONFIG,
  ENDPOINTS,
  DEFAULT_PARAMS,
  IMAGE_SIZES,
  SORT_OPTIONS,
  BEST_OF_CATEGORIES,
  ERROR_MESSAGES,
  MENU_CATEGORIES,
} from "./constants";

// Base API client
class TMDbAPI {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.authHeader = API_CONFIG.AUTH_HEADER;
  }

  // Generic request method
  async makeRequest(endpoint, params = {}) {
    try {
      const url = new URL(`${this.baseURL}${endpoint}`);

      // Merge default params with provided params
      const queryParams = { ...DEFAULT_PARAMS, ...params };

      // Add parameters to URL
      Object.keys(queryParams).forEach((key) => {
        if (queryParams[key] !== undefined && queryParams[key] !== null) {
          url.searchParams.append(key, queryParams[key]);
        }
      });

      const response = await fetch(url.toString(), {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.authHeader}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return this.formatResponse(data);
    } catch (error) {
      console.error("API Request Error:", error);
      throw this.handleError(error);
    }
  }

  // Format API response
  formatResponse(data) {
    return {
      ...data,
      results: data.results
        ? data.results.map((item) => ({
            ...item,
            poster_url: this.getImageUrl(
              item.poster_path,
              IMAGE_SIZES.POSTER.W500
            ),
            backdrop_url: this.getImageUrl(
              item.backdrop_path,
              IMAGE_SIZES.BACKDROP.W1280
            ),
            profile_url: this.getImageUrl(
              item.profile_path,
              IMAGE_SIZES.PROFILE.W185
            ),
          }))
        : undefined,
    };
  }

  // Handle API errors
  handleError(error) {
    if (error.message.includes("429")) {
      return new Error(ERROR_MESSAGES.RATE_LIMIT);
    } else if (error.message.includes("404")) {
      return new Error(ERROR_MESSAGES.NOT_FOUND);
    } else if (error.message.includes("Network")) {
      return new Error(ERROR_MESSAGES.NETWORK_ERROR);
    } else {
      return new Error(ERROR_MESSAGES.API_ERROR);
    }
  }

  // Get full image URL
  getImageUrl(imagePath, size = IMAGE_SIZES.POSTER.W500) {
    if (!imagePath) return null;
    return `${API_CONFIG.IMAGE_BASE_URL}/${size}${imagePath}`;
  }
}

// Initialize API client
const api = new TMDbAPI();

// Movie Services
export const movieService = {
  // Get popular movies
  getPopular: (page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_POPULAR, { page });
  },

  // Get top rated movies
  getTopRated: (page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_TOP_RATED, { page });
  },

  // Get now playing movies
  getNowPlaying: (page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_NOW_PLAYING, { page });
  },

  // Get upcoming movies
  getUpcoming: (page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_UPCOMING, { page });
  },

  // Discover movies with filters
  discover: (filters = {}) => {
    const params = {
      sort_by: filters.sortBy || SORT_OPTIONS.POPULARITY_DESC,
      page: filters.page || 1,
      with_genres: filters.genres,
      "primary_release_date.gte": filters.releaseDateFrom,
      "primary_release_date.lte": filters.releaseDateTo,
      "vote_average.gte": filters.minRating,
      "vote_average.lte": filters.maxRating,
      with_runtime_gte: filters.minRuntime,
      with_runtime_lte: filters.maxRuntime,
    };

    return api.makeRequest(ENDPOINTS.DISCOVER_MOVIES, params);
  },

  // Get movie details
  getDetails: (movieId) => {
    return api.makeRequest(`${ENDPOINTS.MOVIE_DETAILS}/${movieId}`, {
      append_to_response: "videos,reviews,similar,credits",
    });
  },

  // Get movie videos
  getVideos: (movieId) => {
    return api.makeRequest(ENDPOINTS.MOVIE_VIDEOS(movieId));
  },

  // Get movie reviews
  getReviews: (movieId, page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_REVIEWS(movieId), { page });
  },

  // Get similar movies
  getSimilar: (movieId, page = 1) => {
    return api.makeRequest(ENDPOINTS.MOVIE_SIMILAR(movieId), { page });
  },

  // Get movie credits
  getCredits: (movieId) => {
    return api.makeRequest(ENDPOINTS.MOVIE_CREDITS(movieId));
  },
};

// TV Series Services
export const tvService = {
  // Get popular TV shows
  getPopular: (page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_POPULAR, { page });
  },

  // Get top rated TV shows
  getTopRated: (page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_TOP_RATED, { page });
  },

  // Get TV shows on the air
  getOnTheAir: (page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_ON_THE_AIR, { page });
  },

  // Get TV shows airing today
  getAiringToday: (page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_AIRING_TODAY, { page });
  },

  // Discover TV shows with filters
  discover: (filters = {}) => {
    const params = {
      sort_by: filters.sortBy || SORT_OPTIONS.POPULARITY_DESC,
      page: filters.page || 1,
      with_genres: filters.genres,
      "first_air_date.gte": filters.firstAirDateFrom,
      "first_air_date.lte": filters.firstAirDateTo,
      "vote_average.gte": filters.minRating,
      "vote_average.lte": filters.maxRating,
    };

    return api.makeRequest(ENDPOINTS.DISCOVER_TV, params);
  },

  // Get TV show details
  getDetails: (tvId) => {
    return api.makeRequest(`${ENDPOINTS.TV_DETAILS}/${tvId}`, {
      append_to_response: "videos,reviews,similar,credits",
    });
  },

  // Get TV show videos
  getVideos: (tvId) => {
    return api.makeRequest(ENDPOINTS.TV_VIDEOS(tvId));
  },

  // Get TV show reviews
  getReviews: (tvId, page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_REVIEWS(tvId), { page });
  },

  // Get similar TV shows
  getSimilar: (tvId, page = 1) => {
    return api.makeRequest(ENDPOINTS.TV_SIMILAR(tvId), { page });
  },

  // Get TV show credits
  getCredits: (tvId) => {
    return api.makeRequest(ENDPOINTS.TV_CREDITS(tvId));
  },
};

// Search Services
export const searchService = {
  // Multi search (movies, TV shows, people)
  multi: (query, page = 1) => {
    if (!query.trim()) {
      return Promise.resolve({ results: [], total_results: 0, total_pages: 0 });
    }
    return api.makeRequest(ENDPOINTS.SEARCH_MULTI, { query, page });
  },

  // Search movies only
  movies: (query, page = 1) => {
    if (!query.trim()) {
      return Promise.resolve({ results: [], total_results: 0, total_pages: 0 });
    }
    return api.makeRequest(ENDPOINTS.SEARCH_MOVIE, { query, page });
  },

  // Search TV shows only
  tv: (query, page = 1) => {
    if (!query.trim()) {
      return Promise.resolve({ results: [], total_results: 0, total_pages: 0 });
    }
    return api.makeRequest(ENDPOINTS.SEARCH_TV, { query, page });
  },

  // Search people only
  people: (query, page = 1) => {
    if (!query.trim()) {
      return Promise.resolve({ results: [], total_results: 0, total_pages: 0 });
    }
    return api.makeRequest(ENDPOINTS.SEARCH_PERSON, { query, page });
  },
};

// Trending Services
export const trendingService = {
  // Get trending all (movies, TV, people)
  getAll: (timeWindow = "day", page = 1) => {
    return api.makeRequest(`/trending/all/${timeWindow}`, { page });
  },

  // Get trending movies
  getMovies: (timeWindow = "day", page = 1) => {
    return api.makeRequest(`/trending/movie/${timeWindow}`, { page });
  },

  // Get trending TV shows
  getTV: (timeWindow = "day", page = 1) => {
    return api.makeRequest(`/trending/tv/${timeWindow}`, { page });
  },

  // Get trending people
  getPeople: (timeWindow = "day", page = 1) => {
    return api.makeRequest(`/trending/person/${timeWindow}`, { page });
  },
};

// Genre Services
export const genreService = {
  // Get movie genres
  getMovieGenres: () => {
    return api.makeRequest(ENDPOINTS.MOVIE_GENRES);
  },

  // Get TV genres
  getTVGenres: () => {
    return api.makeRequest(ENDPOINTS.TV_GENRES);
  },
};

// Main content service based on menu categories
export const contentService = {
  // Get content based on category
  getByCategory: (category, page = 1, filters = {}) => {
    switch (category) {
      case MENU_CATEGORIES.MOVIES:
        return movieService.discover({ ...filters, page });

      case MENU_CATEGORIES.TV_SERIES:
        return tvService.discover({ ...filters, page });

      case MENU_CATEGORIES.NOW_PLAYING:
        return movieService.getNowPlaying(page);

      case MENU_CATEGORIES.BEST_OF:
        return contentService.getBestOf(
          filters.bestOfType || BEST_OF_CATEGORIES.TOP_RATED_MOVIES,
          page
        );

      default:
        return Promise.reject(new Error("Invalid category"));
    }
  },

  // Get best of content
  getBestOf: (type, page = 1) => {
    switch (type) {
      case BEST_OF_CATEGORIES.TOP_RATED_MOVIES:
        return movieService.getTopRated(page);

      case BEST_OF_CATEGORIES.TOP_RATED_TV:
        return tvService.getTopRated(page);

      case BEST_OF_CATEGORIES.TRENDING_TODAY:
        return trendingService.getAll("day", page);

      case BEST_OF_CATEGORIES.TRENDING_WEEK:
        return trendingService.getAll("week", page);

      default:
        return movieService.getTopRated(page);
    }
  },
};

// Utility functions
export const utils = {
  // Get image URL helper
  getImageUrl: api.getImageUrl.bind(api),

  // Format runtime from minutes to hours and minutes
  formatRuntime: (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  },

  // Format release date
  formatDate: (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  },

  // Format vote average
  formatRating: (voteAverage) => {
    if (!voteAverage) return "N/A";
    return Math.round(voteAverage * 10) / 10;
  },

  // Get year from date
  getYear: (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).getFullYear();
  },

  // Check if content is movie or TV show
  getMediaType: (item) => {
    if (item.title || item.release_date) return "movie";
    if (item.name || item.first_air_date) return "tv";
    return item.media_type || "unknown";
  },

  // Get display title for movie or TV show
  getDisplayTitle: (item) => {
    return item.title || item.name || "Unknown Title";
  },

  // Get display date for movie or TV show
  getDisplayDate: (item) => {
    return item.release_date || item.first_air_date;
  },
};

// Export everything as default service object
const tmdbService = {
  movie: movieService,
  tv: tvService,
  search: searchService,
  trending: trendingService,
  genre: genreService,
  content: contentService,
  utils,
};

export default tmdbService;
