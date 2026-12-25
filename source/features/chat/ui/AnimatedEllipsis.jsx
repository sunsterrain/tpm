import { useEffect, useState } from "react";

export function AnimatedEllipsis() {
  const [dots, setDots] = useState("...");
  useEffect(() => {
    const intervalID = setInterval(() => {
      if (dots.length === 3) {
        setDots("");
      } else {
        setDots(dots + ".");
      }
    }, 200);
    return () => clearInterval(intervalID);
  }, [dots]);
  return <span>{dots}</span>;
}
