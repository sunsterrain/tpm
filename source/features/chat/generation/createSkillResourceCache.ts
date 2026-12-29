export const createSkillResourceCache = ({ maxBytes }: { maxBytes: number }) => {
  const entries = new Map<any, any>();
  let totalBytes = 0;
  const removeEntry = (cacheKey: string) => {
    const cacheEntry = entries.get(cacheKey);
    if (cacheEntry) {
      entries.delete(cacheKey);
      totalBytes -= cacheEntry.size;
    }
  };
  return {
    has: (cacheKey: string) => entries.has(cacheKey),
    get: (cacheKey: string) => {
      const cacheEntry = entries.get(cacheKey);
      if (cacheEntry) {
        entries.delete(cacheKey);
        entries.set(cacheKey, cacheEntry);
        return cacheEntry.promise;
      }
    },
    set: (cacheKey: string, promise: any) => {
      removeEntry(cacheKey);
      const cacheEntry = {
        promise,
        size: 0,
      };
      entries.set(cacheKey, cacheEntry);
      promise.then(
        (result: any) => {
          if (entries.get(cacheKey) === cacheEntry) {
            cacheEntry.size =
              (result?.textContent?.length || 0) + (result?.base64Content?.length || 0);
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
