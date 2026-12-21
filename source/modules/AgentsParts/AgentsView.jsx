import * as React from "react";
export function createAgentsView() {
  return React.forwardRef(function ({ title, titleId, ...rest }, value) {
    return React.createElement(
      "svg",
      Object.assign(
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 20 20",
          fill: "currentColor",
          "aria-hidden": "true",
          "data-slot": "icon",
          ref: value,
          "aria-labelledby": titleId,
        },
        rest,
      ),
      title
        ? React.createElement(
            "title",
            {
              id: titleId,
            },
            title,
          )
        : null,
      React.createElement("path", {
        fillRule: "evenodd",
        d: "M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z",
        clipRule: "evenodd",
      }),
    );
  });
}
