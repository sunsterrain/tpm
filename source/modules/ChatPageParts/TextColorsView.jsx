import * as React from "react";
import { XYView } from "../ChatPage.jsx";
import { Text } from "../components/ui/Text.jsx";
export function TextColorsView({
  text,
  colors = {
    first: "#9E7AFF",
    second: "#FE8BBB",
  },
  className = "",
  sparklesCount = 10,
  ...rest
}) {
  let [items, setItems] = React.useState([]);
  React.useEffect(() => {
    let callback = () => {
      let text2 = `${100 * Math.random()}%`,
        text3 = `${100 * Math.random()}%`,
        first = Math.random() > 0.5 ? colors.first : colors.second,
        amount = 2 * Math.random(),
        amount2 = +Math.random() + 0.3,
        amount3 = 10 * Math.random() + 5;
      return {
        id: `${text2}-${text3}-${Date.now()}`,
        x: text2,
        y: text3,
        color: first,
        delay: amount,
        scale: amount2,
        lifespan: amount3,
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
    let setIntervalResult = setInterval(() => {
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
          <XYView {...item} key={item.id} />
        ))}
        <strong>{text}</strong>
      </Text>
    </div>
  );
}
