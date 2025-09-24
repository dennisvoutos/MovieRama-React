import React, { useState, useEffect, useCallback } from "react";
import { message, Radio } from "antd";
import { contentService, genreService } from "../services";
import { MENU_CATEGORIES, BEST_OF_OPTIONS } from "../constants";
import MovieGrid from "./MovieGrid";
import styles from "../styles/ContentContainer.module.css";

const ContentContainer = ({
  category,
  onItemClick,
  searchResults = null,
  isSearchActive = false,
}) => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [genres, setGenres] = useState([]);
  const [selectedBestOf, setSelectedBestOf] = useState(
    BEST_OF_OPTIONS[0].value
  );

  // Load genres on component mount
  useEffect(() => {
    loadGenres();
  }, []);

  const loadGenres = async () => {
    try {
      const [movieGenres, tvGenres] = await Promise.all([
        genreService.getMovieGenres(),
        genreService.getTVGenres(),
      ]);

      // Combine and deduplicate genres
      const allGenres = [...movieGenres.genres, ...tvGenres.genres];
      const uniqueGenres = allGenres.filter(
        (genre, index, self) =>
          index === self.findIndex((g) => g.id === genre.id)
      );

      setGenres(uniqueGenres);
    } catch (err) {
      console.error("Error loading genres:", err);
    }
  };

  const getFiltersForCategory = useCallback(
    (cat) => {
      switch (cat) {
        case MENU_CATEGORIES.MOVIES:
          return { sortBy: "popularity.desc" };
        case MENU_CATEGORIES.TV_SERIES:
          return { sortBy: "popularity.desc" };
        case MENU_CATEGORIES.NOW_PLAYING:
          return {};
        case MENU_CATEGORIES.BEST_OF:
          return { bestOfType: selectedBestOf };
        default:
          return {};
      }
    },
    [selectedBestOf]
  );

  const loadContent = useCallback(
    async (page = 1, reset = false) => {
      if (!category) return;

      setLoading(true);
      setError(null);

      try {
        const filters = getFiltersForCategory(category);
        const response = await contentService.getByCategory(
          category,
          page,
          filters
        );

        if (reset) {
          setContent(response.results || []);
        } else {
          setContent((prev) => [...prev, ...(response.results || [])]);
        }

        setHasMore(page < (response.total_pages || 0));
        setCurrentPage(page);
      } catch (err) {
        console.error("Error loading content:", err);
        setError(err);
        message.error("Failed to load content. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [category, getFiltersForCategory]
  );

  const resetAndLoadContent = useCallback(() => {
    setContent([]);
    setCurrentPage(1);
    setHasMore(true);
    setError(null);
    loadContent(1, true);
  }, [loadContent]);

  // Load content when category changes or selectedBestOf changes
  useEffect(() => {
    if (!isSearchActive && category) {
      resetAndLoadContent();
    }
  }, [category, selectedBestOf, isSearchActive, resetAndLoadContent]);

  const getCategoryTitle = (cat) => {
    switch (cat) {
      case MENU_CATEGORIES.MOVIES:
        return "Popular Movies";
      case MENU_CATEGORIES.TV_SERIES:
        return "Popular TV Series";
      case MENU_CATEGORIES.NOW_PLAYING:
        return "Now Playing in Theaters";
      case MENU_CATEGORIES.BEST_OF:
        return getBestOfTitle();
      default:
        return "Content";
    }
  };

  const handleLoadMore = async () => {
    if (!hasMore || loading) return;
    await loadContent(currentPage + 1, false);
  };

  const handleBestOfChange = (e) => {
    setSelectedBestOf(e.target.value);
  };

  const getBestOfTitle = () => {
    const option = BEST_OF_OPTIONS.find((opt) => opt.value === selectedBestOf);
    return option ? option.label : "Best Of All Time";
  };

  // If search is active, display search results
  if (isSearchActive && searchResults) {
    return (
      <div className={styles.contentContainer}>
        <MovieGrid
          items={searchResults.results || []}
          loading={searchResults.loading}
          error={searchResults.error}
          hasMore={false}
          onItemClick={onItemClick}
          genres={genres}
          title={`Search Results (${searchResults.total_results || 0})`}
          showRating={true}
          showGenres={true}
          emptyMessage="No search results found"
        />
      </div>
    );
  }

  // Regular category content
  return (
    <div className={styles.contentContainer}>
      {category === MENU_CATEGORIES.BEST_OF && (
        <div className={styles.bestOfHeader}>
          <h2 className={styles.categoryTitle}>Best Of All Time</h2>
          <Radio.Group
            value={selectedBestOf}
            onChange={handleBestOfChange}
            className={styles.bestOfRadio}
          >
            {BEST_OF_OPTIONS.map((option) => (
              <Radio.Button
                key={option.value}
                value={option.value}
                className={styles.radioButton}
              >
                {option.label}
              </Radio.Button>
            ))}
          </Radio.Group>
        </div>
      )}
      <MovieGrid
        items={content}
        loading={loading}
        error={error}
        hasMore={hasMore}
        onLoadMore={handleLoadMore}
        onItemClick={onItemClick}
        genres={genres}
        title={
          category === MENU_CATEGORIES.BEST_OF
            ? getBestOfTitle()
            : getCategoryTitle(category)
        }
        showRating={true}
        showGenres={
          category === MENU_CATEGORIES.MOVIES ||
          category === MENU_CATEGORIES.TV_SERIES
        }
        emptyMessage={`No ${getCategoryTitle(category).toLowerCase()} found`}
      />
    </div>
  );
};

export default ContentContainer;
