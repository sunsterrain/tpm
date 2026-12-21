function Base64DataUrlParser(e) {
  let t = e.match(/data:([^;]+);base64,(.*)/);
  if (t && 3 === t.length)
    return {
      mimeType: t[1],
      data: t[2],
    };
  throw Error("Invalid Base64");
}
export { Base64DataUrlParser };
