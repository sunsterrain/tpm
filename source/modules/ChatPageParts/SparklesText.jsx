import { useEffect, useState } from "react";
import { Sparkle } from "../ChatPage.jsx";
import { Text } from "../components/ui/Text.jsx";
export function SparklesText({
  text,
  colors = {
    first: "#9E7AFF",
    second: "#FE8BBB",
  },
  className = "",
  sparklesCount = 10,
  ...rest
}) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const callback = () => {
      const text2 = `${100 * Math.random()}%`;
      const text3 = `${100 * Math.random()}%`;
      const first = Math.random() > 0.5 ? colors.first : colors.second;
      const amount = 2 * Math.random();
      const scale = +Math.random() + 0.3;
      const lifespan = 10 * Math.random() + 5;
      return {
        id: `${text2}-${text3}-${Date.now()}`,
        x: text2,
        y: text3,
        color: first,
        delay: amount,
        scale,
        lifespan,
      };
    };
    setItems(
      Array.from(
        {
          length: sparklesCount,
        },
        callback,
      ),
    );
    const setIntervalResult = setInterval(() => {
      setItems((previousItems) =>
        previousItems.map((previousItem) =>
          previousItem.lifespan <= 0
            ? callback()
            : {
                ...previousItem,
                lifespan: previousItem.lifespan - 0.1,
              },
        ),
      );
    }, 100);
    return () => clearInterval(setIntervalResult);
  }, [colors.first, colors.second, sparklesCount]);
  return (
    <div
      className={`text-6xl font-bold ${className}`}
      {...rest}
      style={{
        "--sparkles-first-color": `${colors.first}`,
        "--sparkles-second-color": `${colors.second}`,
      }}
    >
      <Text position="relative" inlineBlock>
        {items.map((item) => (
          <Sparkle {...item} key={item.id} />
        ))}
        <strong>{text}</strong>
      </Text>
    </div>
  );
}
