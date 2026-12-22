// Shared client-side cache for travel catalog data (cities, stations, airports).
// TTL + stale-while-revalidate + per-key in-flight lock.
const TTL_MS = 20 * 60 * 1000; // 20 minutes
const STALE_MS = 60 * 60 * 1000;

function createTravelCache() {
  const store = new Map();
  const inflight = new Map();
  const now = Date.now;

  function get(key) {
    const entry = store.get(key);
    if (!entry) return null;
    const t = now();
    return {
      value: entry.value,
      fetchedAt: entry.fetchedAt,
      ageMs: t - entry.fetchedAt,
      fresh: t < entry.expiresAt,
      stale: t < entry.staleUntil,
      expired: t >= entry.expiresAt,
    };
  }

  function set(key, value, ttl = TTL_MS) {
    const t = now();
    store.set(key, { value, fetchedAt: t, expiresAt: t + ttl, staleUntil: t + ttl + STALE_MS });
    return value;
  }

  function del(key) {
    return store.delete(key);
  }

  function refresh(key, fetcher) {
    if (inflight.has(key)) return inflight.get(key);
    const promise = (async () => {
      try {
        const value = await fetcher();
        set(key, value);
        return value;
      } finally {
        inflight.delete(key);
      }
    })();
    inflight.set(key, promise);
    return promise;
  }

  async function getOrFetch(key, fetcher) {
    const entry = store.get(key);
    const t = now();
    if (entry && t < entry.expiresAt) return entry.value;
    if (entry && t < entry.staleUntil && !inflight.has(key)) {
      refresh(key, fetcher).catch(() => {});
      return entry.value;
    }
    return refresh(key, fetcher);
  }

  return { get, set, del, getOrFetch, refresh };
}

export const travelCache = createTravelCache();
