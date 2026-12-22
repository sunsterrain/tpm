import { Stack } from "../../components/ui/Stack.jsx";
import * as React from "react";
import { joinClassNames } from "../../ChatUtilities.jsx";
function FadeScaleContainer({ children }) {
  return (
    <Stack mx="auto" fullWidth className="fade-scale">
      {children}
    </Stack>
  );
}
export function DelayView({ children, className, delay = 1e3, ...rest }) {
  let value = React.useMemo(() => React.Children.toArray(children), [children]),
    [count, setCount] = React.useState(0),
    [count2, setCount2] = React.useState(0);
  React.useEffect(() => {
    let setTimeoutResult = setTimeout(() => {
      if (count < value.length - 1)
        setCount((previousCount) => previousCount + 1);
      else {
        setCount(0);
        setCount2((previousCount2) => previousCount2 + 1);
      }
    }, delay);
    return () => clearTimeout(setTimeoutResult);
  }, [count, delay, value.length]);
  let items = React.useMemo(
    () => value.slice(0, count + 1).reverse(),
    [count, value],
  );
  return (
    <div
      className={joinClassNames("flex flex-col items-center", className)}
      {...rest}
    >
      {items.map((item, index) => (
        <FadeScaleContainer key={String(item.key || index) + "-" + count2}>
          {item}
        </FadeScaleContainer>
      ))}
    </div>
  );
}
