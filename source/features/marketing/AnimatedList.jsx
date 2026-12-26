import { Stack } from "../../shared/ui/Stack.jsx";
import { Children, useEffect, useMemo, useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

function FadeScaleContainer({ children }) {
  return (
    <Stack mx="auto" fullWidth className="fade-scale">
      {children}
    </Stack>
  );
}

export function AnimatedList({ children, className, delay = 1000, ...rest }) {
  const childList = useMemo(() => Children.toArray(children), [children]);
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      if (visibleIndex < childList.length - 1)
        setVisibleIndex((previousCount) => previousCount + 1);
      else {
        setVisibleIndex(0);
        setLoopCount((previousCount) => previousCount + 1);
      }
    }, delay);
    return () => clearTimeout(timeoutID);
  }, [visibleIndex, delay, childList.length]);
  const visibleItems = useMemo(
    () => childList.slice(0, visibleIndex + 1).reverse(),
    [visibleIndex, childList],
  );
  return (
    <div
      className={joinClassNames("flex flex-col items-center", className)}
      {...rest}
    >
      {visibleItems.map((item, index) => (
        <FadeScaleContainer key={String(item.key || index) + "-" + loopCount}>
          {item}
        </FadeScaleContainer>
      ))}
    </div>
  );
}
