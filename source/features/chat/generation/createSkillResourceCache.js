export const createSkillResourceCache = ({ maxBytes }) => {
  const entries = new Map();
  let totalBytes = 0;
  const removeEntry = (cacheKey) => {
    const cacheEntry = entries.get(cacheKey);
    if (cacheEntry) {
      entries.delete(cacheKey);
      totalBytes -= cacheEntry.size;
    }
  };
  return {
    has: (cacheKey) => entries.has(cacheKey),
    get: (cacheKey) => {
      const cacheEntry = entries.get(cacheKey);
      if (cacheEntry) {
        entries.delete(cacheKey);
        entries.set(cacheKey, cacheEntry);
        return cacheEntry.promise;
      }
    },
    set: (cacheKey, promise) => {
      removeEntry(cacheKey);
      const cacheEntry = {
        promise,
        size: 0,
      };
      entries.set(cacheKey, cacheEntry);
      promise.then(
        (result) => {
          if (entries.get(cacheKey) === cacheEntry) {
            cacheEntry.size =
              (result?.textContent?.length || 0) +
              (result?.base64Content?.length || 0);
            totalBytes += cacheEntry.size;
            for (const item of entries.keys()) {
              if (totalBytes <= maxBytes) break;
              removeEntry(item);
            }
          }
        },
        () => {
          if (entries.get(cacheKey) === cacheEntry) {
            removeEntry(cacheKey);
          }
        },
      );
    },
  };
};
