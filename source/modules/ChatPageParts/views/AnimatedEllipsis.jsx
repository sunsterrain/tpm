import * as React from "react";
export function AnimatedEllipsis() {
  let [text, setText] = React.useState("...");
  React.useEffect(() => {
    let setIntervalResult = setInterval(() => {
      text.length === 3 ? setText("") : setText(text + ".");
    }, 200);
    return () => clearInterval(setIntervalResult);
  }, [text]);
  return <span>{text}</span>;
}
