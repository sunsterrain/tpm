export const createSkillResourceCache = ({ maxBytes }) => {
  let s = new Map(),
    l = 0,
    u = (o) => {
      let u = s.get(o);
      if (u) {
        s.delete(o);
        l -= u.size;
      }
    };
  return {
    has: (o) => s.has(o),
    get: (o) => {
      let l = s.get(o);
      if (l) {
        s.delete(o);
        s.set(o, l);
        return l.promise;
      }
    },
    set: (c, d) => {
      u(c);
      let p = {
        promise: d,
        size: 0,
      };
      s.set(c, p);
      d.then(
        (d) => {
          if (s.get(c) === p)
            for (let c of ((p.size =
              (d?.textContent?.length || 0) + (d?.base64Content?.length || 0)),
            (l += p.size),
            s.keys())) {
              if (l <= maxBytes) break;
              u(c);
            }
        },
        () => {
          s.get(c) === p && u(c);
        },
      );
    },
  };
};
