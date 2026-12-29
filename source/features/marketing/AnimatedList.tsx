import { Stack } from "../../shared/ui/Stack.tsx";
import { Children, useEffect, useMemo, useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ReactNode } from "react";

function FadeScaleContainer({ children }: { children: ReactNode }) {
  return (
    <Stack mx="auto" fullWidth className="fade-scale">
      {children}
    </Stack>
  );
}

type AnimatedListProps = Omit<ComponentProps<"div">, "children" | "className" | "delay"> & {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function AnimatedList({ children, className, delay = 1000, ...rest }: AnimatedListProps) {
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
    <div className={joinClassNames("flex flex-col items-center", className)} {...rest}>
      {visibleItems.map((item: any, index: number) => (
        <FadeScaleContainer key={String(item.key || index) + "-" + loopCount}>
          {item}
        </FadeScaleContainer>
      ))}
    </div>
  );
}
