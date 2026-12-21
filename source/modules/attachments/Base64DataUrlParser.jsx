let Base64DataUrlParserApi;
Base64DataUrlParserApi = {
  f: function (e) {
    let t = e.match(/data:([^;]+);base64,(.*)/);
    if (t && 3 === t.length) return {
      mimeType: t[1],
      data: t[2]
    };
    throw Error("Invalid Base64");
  }
};
export { Base64DataUrlParserApi };
