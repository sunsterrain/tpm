import { Stack } from "../../components/ui/Stack.jsx";
import { Children, useEffect, useMemo, useState } from "react";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
function FadeScaleContainer({ children }) {
  return (
    <Stack mx="auto" fullWidth className="fade-scale">
      {children}
    </Stack>
  );
}
export function AnimatedList({ children, className, delay = 1e3, ...rest }) {
  const handleToArray = useMemo(() => Children.toArray(children), [children]);
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      if (visibleIndex < handleToArray.length - 1)
        setVisibleIndex((previousCount) => previousCount + 1);
      else {
        setVisibleIndex(0);
        setLoopCount((previousCount) => previousCount + 1);
      }
    }, delay);
    return () => clearTimeout(timeoutID);
  }, [visibleIndex, delay, handleToArray.length]);
  const items = useMemo(
    () => handleToArray.slice(0, visibleIndex + 1).reverse(),
    [visibleIndex, handleToArray],
  );
  return (
    <div
      className={joinClassNames("flex flex-col items-center", className)}
      {...rest}
    >
      {items.map((item, index) => (
        <FadeScaleContainer key={String(item.key || index) + "-" + loopCount}>
          {item}
        </FadeScaleContainer>
      ))}
    </div>
  );
}
