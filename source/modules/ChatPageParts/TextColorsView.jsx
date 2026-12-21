import * as React from "react";
import { XYView } from "../ChatPage.jsx";
export function TextColorsView({
  text,
  colors = {
    first: "#9E7AFF",
    second: "#FE8BBB",
  },
  className = "",
  sparklesCount = 10,
  ...n
}) {
  let [i, r] = React.useState([]);
  React.useEffect(() => {
    let e = () => {
      let e = `${100 * Math.random()}%`,
        s = `${100 * Math.random()}%`,
        a = Math.random() > 0.5 ? colors.first : colors.second,
        n = 2 * Math.random(),
        i = +Math.random() + 0.3,
        r = 10 * Math.random() + 5;
      return {
        id: `${e}-${s}-${Date.now()}`,
        x: e,
        y: s,
        color: a,
        delay: n,
        scale: i,
        lifespan: r,
      };
    };
    r(
      Array.from(
        {
          length: sparklesCount,
        },
        e,
      ),
    );
    let s = setInterval(() => {
      r((t) =>
        t.map((t) =>
          t.lifespan <= 0
            ? e()
            : {
                ...t,
                lifespan: t.lifespan - 0.1,
              },
        ),
      );
    }, 100);
    return () => clearInterval(s);
  }, [colors.first, colors.second, sparklesCount]);
  return (
    <div
      className={`text-6xl font-bold ${className}`}
      {...n}
      style={{
        "--sparkles-first-color": `${colors.first}`,
        "--sparkles-second-color": `${colors.second}`,
      }}
    >
      <span className="relative inline-block">
        {i.map((e) => (
          <XYView {...e} key={e.id} />
        ))}
        <strong>{text}</strong>
      </span>
    </div>
  );
}
