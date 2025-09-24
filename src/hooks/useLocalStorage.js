import { useState, useEffect, useCallback } from "react";

export const useLocalStorage = (key, initialValue) => {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  const setValue = useCallback(
    (value) => {
      try {
        // Allow value to be a function so we have the same API as useState
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);

        // Save to localStorage
        if (valueToStore === undefined) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  // Remove item from localStorage
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  // Listen for changes to this localStorage key from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing localStorage key "${key}":`, error);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue, removeValue];
};

// Specialized hooks for common use cases
export const useUserPreferences = () => {
  return useLocalStorage("movierama_user_preferences", {
    selectedCategory: "movies",
    viewMode: "grid",
    autoplay: false,
    theme: "dark",
  });
};

export const useRecentlyViewed = () => {
  const [recentItems, setRecentItems] = useLocalStorage(
    "movierama_recently_viewed",
    []
  );

  const addRecentItem = useCallback(
    (item) => {
      setRecentItems((prev) => {
        // Remove item if it already exists
        const filtered = prev.filter((existing) => existing.id !== item.id);
        // Add to beginning and limit to 20 items
        return [item, ...filtered].slice(0, 20);
      });
    },
    [setRecentItems]
  );

  const clearRecentItems = useCallback(() => {
    setRecentItems([]);
  }, [setRecentItems]);

  return {
    recentItems,
    addRecentItem,
    clearRecentItems,
  };
};

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useLocalStorage("movierama_watchlist", []);

  const addToWatchlist = useCallback(
    (item) => {
      setWatchlist((prev) => {
        // Check if item already exists
        const exists = prev.some((existing) => existing.id === item.id);
        if (exists) return prev;

        // Add to beginning
        return [item, ...prev];
      });
    },
    [setWatchlist]
  );

  const removeFromWatchlist = useCallback(
    (itemId) => {
      setWatchlist((prev) => prev.filter((item) => item.id !== itemId));
    },
    [setWatchlist]
  );

  const isInWatchlist = useCallback(
    (itemId) => {
      return watchlist.some((item) => item.id === itemId);
    },
    [watchlist]
  );

  const clearWatchlist = useCallback(() => {
    setWatchlist([]);
  }, [setWatchlist]);

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    clearWatchlist,
  };
};
