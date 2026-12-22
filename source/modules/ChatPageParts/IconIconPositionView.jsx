import { RadialSpinnerIcon } from "../icons/RadialSpinnerIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import "../ChatPage.jsx";
export function IconIconPositionView({
  icon: _Viewe5,
  iconPosition = "first",
  size = "small",
  onClick,
  isDisabled,
  loading,
  isActive,
  className,
  textClassName,
  children,
  text,
  ...rest
}) {
  let isDisabled2 = isDisabled || loading,
    text2 = size === "small" ? "w-4 h-4" : size === "medium" ? "w-5 h-5" : "",
    text3 =
      _Viewe5 && text && size === "medium"
        ? iconPosition === "first"
          ? "ps-3 pe-4"
          : "ps-4 pe-3"
        : "";
  return (
    <button
      disabled={isDisabled2}
      className={(0, JoinClassNames)(
        "justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors overflow-hidden relative px-2",
        className,
        size === "small"
          ? "h-9 rounded-md"
          : size === "medium"
            ? "h-11 rounded-xl"
            : "",
        text3,
        isActive
          ? "bg-blue-700 text-white"
          : loading
            ? "bg-blue-600 text-white"
            : isDisabled2
              ? "text-neutral-400 bg-gray-200"
              : "bg-blue-600 text-white",
      )}
      onClick={onClick}
      {...rest}
    >
      <span
        className={(0, JoinClassNames)(
          "absolute inset-0 w-full transition-opacity -z-0",
          loading
            ? "bg-white opacity-25"
            : "opacity-0 sm:hover:opacity-100 sm:hover:bg-white/20 active:bg-white/25",
        )}
      />
      {_Viewe5 &&
        iconPosition === "first" &&
        (loading ? (
          <RadialSpinnerIcon
            className={(0, JoinClassNames)(text2, "flex-shrink-0")}
          />
        ) : (
          <_Viewe5
            className={(0, JoinClassNames)(text2, "flex-shrink-0")}
            aria-hidden="true"
          />
        ))}
      {text && (
        <span
          className={(0, JoinClassNames)(
            "text-center text-white font-semibold sm:leading-normal leading-tight",
            size === "medium" ? "text-sm sm:text-base" : "",
            _Viewe5 &&
              size === "medium" &&
              (iconPosition === "first" ? "ms-2" : "me-2"),
            textClassName,
          )}
        >
          {text}
        </span>
      )}
      {_Viewe5 &&
        iconPosition === "last" &&
        (loading ? (
          <RadialSpinnerIcon
            className={(0, JoinClassNames)(text2, "flex-shrink-0")}
          />
        ) : (
          <_Viewe5
            className={(0, JoinClassNames)(text2, "flex-shrink-0")}
            aria-hidden="true"
          />
        ))}
    </button>
  );
}
