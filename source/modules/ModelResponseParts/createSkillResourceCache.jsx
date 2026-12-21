export const createSkillResourceCache = ({ maxBytes }) => {
  let map = new Map(),
    number = 0,
    callback = (value) => {
      let value2 = map.get(value);
      if (value2) {
        map.delete(value);
        number -= value2.size;
      }
    };
  return {
    has: (value) => map.has(value),
    get: (value) => {
      let value2 = map.get(value);
      if (value2) {
        map.delete(value);
        map.set(value, value2);
        return value2.promise;
      }
    },
    set: (value, promise) => {
      callback(value);
      let options = {
        promise: promise,
        size: 0,
      };
      map.set(value, options);
      promise.then(
        (result) => {
          if (map.get(value) === options)
            for (let item of ((options.size =
              (result?.textContent?.length || 0) +
              (result?.base64Content?.length || 0)),
            (number += options.size),
            map.keys())) {
              if (number <= maxBytes) break;
              callback(item);
            }
        },
        () => {
          map.get(value) === options && callback(value);
        },
      );
    },
  };
};
