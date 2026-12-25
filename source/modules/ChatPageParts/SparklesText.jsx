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
  const [sparkles, setSparkles] = useState([]);
  useEffect(() => {
    const createSparkle = () => {
      const left = `${100 * Math.random()}%`;
      const top = `${100 * Math.random()}%`;
      const first = Math.random() > 0.5 ? colors.first : colors.second;
      const delay = 2 * Math.random();
      const scale = +Math.random() + 0.3;
      const lifespan = 10 * Math.random() + 5;
      return {
        id: `${left}-${top}-${Date.now()}`,
        x: left,
        y: top,
        color: first,
        delay,
        scale,
        lifespan,
      };
    };
    setSparkles(
      Array.from(
        {
          length: sparklesCount,
        },
        createSparkle,
      ),
    );
    const intervalID = setInterval(() => {
      setSparkles((previousItems) =>
        previousItems.map((previousItem) =>
          previousItem.lifespan <= 0
            ? createSparkle()
            : {
                ...previousItem,
                lifespan: previousItem.lifespan - 0.1,
              },
        ),
      );
    }, 100);
    return () => clearInterval(intervalID);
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
        {sparkles.map((sparkle) => (
          <Sparkle {...sparkle} key={sparkle.id} />
        ))}
        <strong>{text}</strong>
      </Text>
    </div>
  );
}
