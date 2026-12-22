import classNames from "classnames";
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
      className={classNames(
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
            className={classNames(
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
