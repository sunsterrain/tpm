let IsHttpUrlApi;
let e = ["http:", "https:"];
IsHttpUrlApi = {
  f: function (t) {
    if ("string" != typeof t) return false;
    try {
      return e.includes(new URL(t).protocol);
    } catch {
      return false;
    }
  }
};
export { IsHttpUrlApi };
