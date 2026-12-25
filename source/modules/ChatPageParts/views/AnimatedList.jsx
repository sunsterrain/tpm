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
  const [count, setCount] = useState(0);
  const [loopCount, setLoopCount] = useState(0);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      if (count < handleToArray.length - 1)
        setCount((previousCount) => previousCount + 1);
      else {
        setCount(0);
        setLoopCount((previousCount) => previousCount + 1);
      }
    }, delay);
    return () => clearTimeout(setTimeoutResult);
  }, [count, delay, handleToArray.length]);
  const items = useMemo(
    () => handleToArray.slice(0, count + 1).reverse(),
    [count, handleToArray],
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
