import * as Classnames from "classnames";
export function ReversePauseOnHoverView({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...rest
}) {
  return (
    <div
      {...rest}
      className={(0, Classnames.default)(
        "group flex overflow-hidden p-2 marquee-container",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className,
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((item, index) => (
          <div
            className={(0, Classnames.default)(
              "flex shrink-0 justify-around marquee-content",
              {
                "marquee-horizontal": !vertical,
                "marquee-vertical": vertical,
                "hover-pause": pauseOnHover,
                "marquee-reverse": reverse,
              },
            )}
            key={index}
          >
            {children}
          </div>
        ))}
    </div>
  );
}
