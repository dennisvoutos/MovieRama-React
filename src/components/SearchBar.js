import React, { useState, useCallback, useEffect } from "react";
import { Input, AutoComplete, Spin, Image } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { searchService, utils } from "../services";
import styles from "../styles/SearchBar.module.css";

// Simple debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

const SearchBar = ({
  onSelectResult,
  placeholder = "Search movies, TV shows...",
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce search input to avoid too many API calls
  const debouncedSearchValue = useDebounce(searchValue, 300);

  const formatSearchResult = useCallback((item) => {
    const title = utils.getDisplayTitle(item);
    const year = utils.getYear(utils.getDisplayDate(item));
    const mediaType = utils.getMediaType(item);
    const typeLabel = mediaType === "movie" ? "Movie" : "TV Show";

    return (
      <div className={styles.searchResultItem}>
        <div className={styles.resultPoster}>
          {item.poster_path && (
            <Image
              src={utils.getImageUrl(item.poster_path, "w92")}
              alt={title}
              className={styles.resultImage}
              preview={false}
              fallback="/placeholder-poster.png"
            />
          )}
        </div>
        <div className={styles.resultInfo}>
          <div className={styles.resultTitle}>{title}</div>
          <div className={styles.resultMeta}>
            {typeLabel} {year !== "N/A" && `• ${year}`}
          </div>
        </div>
      </div>
    );
  }, []);

  const performSearch = useCallback(
    async (query) => {
      setLoading(true);
      try {
        const response = await searchService.multi(query);
        const formattedResults = response.results
          .filter((item) => item.media_type !== "person") // Filter out people
          .slice(0, 8) // Limit to 8 results for dropdown
          .map((item) => ({
            value: item.id.toString(),
            label: formatSearchResult(item),
            item: item,
          }));

        setSearchResults(formattedResults);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    },
    [formatSearchResult]
  );

  // Perform search when debounced value changes
  useEffect(() => {
    if (debouncedSearchValue.trim()) {
      performSearch(debouncedSearchValue);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearchValue, performSearch]);

  const handleSearch = (value) => {
    setSearchValue(value);
  };

  const handleSelect = (value, option) => {
    if (onSelectResult && option.item) {
      onSelectResult(option.item);
    }
    setSearchValue("");
    setSearchResults([]);
  };

  const handlePressEnter = () => {
    if (searchResults.length > 0 && onSelectResult) {
      onSelectResult(searchResults[0].item);
      setSearchValue("");
      setSearchResults([]);
    }
  };

  return (
    <div className={styles.searchContainer}>
      <AutoComplete
        value={searchValue}
        options={searchResults}
        onSearch={handleSearch}
        onSelect={handleSelect}
        placeholder={placeholder}
        className={styles.searchInput}
        dropdownClassName={styles.searchDropdown}
        notFoundContent={loading ? <Spin size="small" /> : null}
      >
        <Input
          prefix={<SearchOutlined className={styles.searchIcon} />}
          onPressEnter={handlePressEnter}
          className={styles.inputField}
        />
      </AutoComplete>
    </div>
  );
};

export default SearchBar;
