import { useEffect, useState } from "react";
export function AnimatedEllipsis() {
  const [text, setText] = useState("...");
  useEffect(() => {
    const setIntervalResult = setInterval(() => {
      if (text.length === 3) {
        setText("");
      } else {
        setText(text + ".");
      }
    }, 200);
    return () => clearInterval(setIntervalResult);
  }, [text]);
  return <span>{text}</span>;
}
