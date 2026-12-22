export let escapeJsonString = (text) =>
  typeof text != "string"
    ? text
    : text.replace(/[\\"\u0000-\u001F\u2028\u2029]/g, function (text5) {
        switch (text5) {
          case '"':
            return '\\"';
          case "\\":
            return "\\\\";
          case "\b":
            return "\\b";
          case "\f":
            return "\\f";
          case "\n":
            return "\\n";
          case "\r":
            return "\\r";
          case "	":
            return "\\t";
          case "\u2028":
            return "\\u2028";
          case "\u2029":
            return "\\u2029";
          default:
            return (
              "\\u" + ("0000" + text5.charCodeAt(0).toString(16)).slice(-4)
            );
        }
      });
