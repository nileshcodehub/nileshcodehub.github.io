import { useCallback, useEffect, useState } from "react";
import userProfile from "../constant/constant.jsx";

const CACHE_KEY = "devto_articles_cache_v1";
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

let memoryCache = null;
let inFlightPromise = null;

function readCachedArticles() {
  const now = Date.now();

  if (memoryCache && now - memoryCache.timestamp < CACHE_TTL_MS) {
    return memoryCache.data;
  }

  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.data) && now - parsed.timestamp < CACHE_TTL_MS) {
      memoryCache = parsed;
      return parsed.data;
    }
  } catch {
    // Ignore storage read/parse errors
  }

  return null;
}

function writeCachedArticles(data) {
  const entry = { data, timestamp: Date.now() };
  memoryCache = entry;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Ignore storage write errors in restricted browser modes
  }
}

async function fetchLiveArticles(apiUrl) {
  if (!inFlightPromise) {
    inFlightPromise = (async () => {
      const res = await fetch(apiUrl);
      if (!res.ok) {
        throw new Error(`API responded with status ${res.status}`);
      }
      const data = await res.json();
      if (!Array.isArray(data)) {
        throw new Error("Unexpected API response format");
      }
      writeCachedArticles(data);
      return data;
    })().finally(() => {
      inFlightPromise = null;
    });
  }
  return inFlightPromise;
}

export function useDevToArticles({ enabled = true } = {}) {
  const { devBlogProfileLink } = userProfile;
  const cached = readCachedArticles();

  const [articles, setArticles] = useState(() => cached || []);
  const [loading, setLoading] = useState(() => enabled && !cached);
  const [error, setError] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const retry = useCallback(() => {
    memoryCache = null;
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore storage errors
    }
    setError(null);
    setLoading(true);
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const existing = refreshTick === 0 ? readCachedArticles() : null;
    if (existing) {
      const frame = requestAnimationFrame(() => {
        setArticles(existing);
        setLoading(false);
        setError(null);
      });
      return () => cancelAnimationFrame(frame);
    }

    let active = true;

    async function load() {
      try {
        const liveData = await fetchLiveArticles(devBlogProfileLink);
        if (active) {
          setArticles(liveData);
          setError(null);
          setLoading(false);
        }
        return;
      } catch (err) {
        console.error("Error fetching live articles:", err);
      }

      // Live API failed -> lazily load fallback snapshot chunk only when needed
      try {
        const fallbackModule = await import("../constant/blogs.js");
        if (active && Array.isArray(fallbackModule.Blogs) && fallbackModule.Blogs.length > 0) {
          setArticles(fallbackModule.Blogs);
          setError(null);
          setLoading(false);
          return;
        }
      } catch (fallbackErr) {
        console.error("Error loading fallback articles:", fallbackErr);
      }

      if (active) {
        setError("Unable to load articles right now.");
        setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [enabled, devBlogProfileLink, refreshTick]);

  return { articles, loading, error, retry };
}
