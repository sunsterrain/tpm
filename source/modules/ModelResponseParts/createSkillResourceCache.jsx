export const createSkillResourceCache = ({ maxBytes }) => {
  const map = new Map();
  let number = 0;
  const removeEntry = (cacheKey) => {
    const cacheEntry = map.get(cacheKey);
    if (cacheEntry) {
      map.delete(cacheKey);
      number -= cacheEntry.size;
    }
  };
  return {
    has: (cacheKey) => map.has(cacheKey),
    get: (cacheKey) => {
      const cacheEntry = map.get(cacheKey);
      if (cacheEntry) {
        map.delete(cacheKey);
        map.set(cacheKey, cacheEntry);
        return cacheEntry.promise;
      }
    },
    set: (cacheKey, promise) => {
      removeEntry(cacheKey);
      const options = {
        promise,
        size: 0,
      };
      map.set(cacheKey, options);
      promise.then(
        (result) => {
          if (map.get(cacheKey) === options) {
            for (const item of ((options.size =
              (result?.textContent?.length || 0) +
              (result?.base64Content?.length || 0)),
            (number += options.size),
            map.keys())) {
              if (number <= maxBytes) break;
              removeEntry(item);
            }
          }
        },
        () => {
          if (map.get(cacheKey) === options) {
            removeEntry(cacheKey);
          }
        },
      );
    },
  };
};
