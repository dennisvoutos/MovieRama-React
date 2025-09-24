import { useState, useCallback } from "react";
import { searchService } from "../services";

export const useSearch = () => {
  const [searchResults, setSearchResults] = useState({
    results: [],
    loading: false,
    error: null,
    total_results: 0,
    total_pages: 0,
    query: "",
  });

  const performSearch = useCallback(async (query, page = 1) => {
    if (!query.trim()) {
      setSearchResults({
        results: [],
        loading: false,
        error: null,
        total_results: 0,
        total_pages: 0,
        query: "",
      });
      return;
    }

    setSearchResults((prev) => ({
      ...prev,
      loading: true,
      error: null,
      query,
    }));

    try {
      const response = await searchService.multi(query, page);

      setSearchResults((prev) => ({
        ...prev,
        results:
          page === 1
            ? response.results
            : [...prev.results, ...response.results],
        loading: false,
        error: null,
        total_results: response.total_results,
        total_pages: response.total_pages,
        query,
      }));

      return response;
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults((prev) => ({
        ...prev,
        loading: false,
        error: error.message || "Search failed",
        results: page === 1 ? [] : prev.results,
      }));
      throw error;
    }
  }, []);

  const clearSearch = useCallback(() => {
    setSearchResults({
      results: [],
      loading: false,
      error: null,
      total_results: 0,
      total_pages: 0,
      query: "",
    });
  }, []);

  return {
    searchResults,
    performSearch,
    clearSearch,
    isSearchActive: searchResults.query.length > 0,
  };
};
