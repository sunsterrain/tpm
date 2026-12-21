function Base64DataUrlParser(props) {
  let match = props.match(/data:([^;]+);base64,(.*)/);
  if (match && 3 === match.length)
    return {
      mimeType: match[1],
      data: match[2],
    };
  throw Error("Invalid Base64");
}
export { Base64DataUrlParser };
