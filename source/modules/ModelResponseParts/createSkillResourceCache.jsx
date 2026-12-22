export const createSkillResourceCache = ({ maxBytes }) => {
  const map = new Map();
  let number = 0;
  const callback = (value) => {
    const value2 = map.get(value);
    if (value2) {
      map.delete(value);
      number -= value2.size;
    }
  };
  return {
    has: (value) => map.has(value),
    get: (value) => {
      const value2 = map.get(value);
      if (value2) {
        map.delete(value);
        map.set(value, value2);
        return value2.promise;
      }
    },
    set: (value, promise) => {
      callback(value);
      const options = {
        promise,
        size: 0,
      };
      map.set(value, options);
      promise.then(
        (result) => {
          if (map.get(value) === options) {
            for (const item of ((options.size =
              (result?.textContent?.length || 0) +
              (result?.base64Content?.length || 0)),
            (number += options.size),
            map.keys())) {
              if (number <= maxBytes) break;
              callback(item);
            }
          }
        },
        () => {
          if (map.get(value) === options) {
            callback(value);
          }
        },
      );
    },
  };
};
