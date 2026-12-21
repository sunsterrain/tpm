let ObjectPathPatcherApi;
class t extends Error {}
ObjectPathPatcherApi = {
  f: ({
    object,
    path,
    patch
  }) => {
    let l;
    if (!object || !path?.length || "function" != typeof patch) return false;
    let i = path[path.length - 1],
      r = path.slice(0, path.length - 1);
    try {
      l = ((e, s) => {
        let a = e;
        for (let e = 0; e < s.length; e++) {
          let l = s[e];
          if (!a?.[l]) throw new t("Invalid path, cannot resolve: " + s.slice(0, e + 1).join("."));
          a = a[l];
        }
        return a;
      })(object, r);
    } catch (error) {
      if (error instanceof t) console.error(error.message, r), l = null;else throw error;
    }
    if (!l) return console.error("Invalid property path at path:", r), false;
    let n = l[i],
      d = patch(n) || {};
    return l[i] = {
      ...n,
      ...d
    }, true;
  }
};
export { ObjectPathPatcherApi };
export const ObjectPathPatcher = ObjectPathPatcherApi.f;
