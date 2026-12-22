function Base64DataUrlParser(props) {
  const match = props.match(/data:([^;]+);base64,(.*)/);
  if (match && match.length === 3)
    return {
      mimeType: match[1],
      data: match[2],
    };
  throw Error("Invalid Base64");
}
export { Base64DataUrlParser };
