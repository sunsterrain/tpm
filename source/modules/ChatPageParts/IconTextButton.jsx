import { RadialSpinnerIcon } from "../icons/RadialSpinnerIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatPage.jsx";
import { Text } from "../components/ui/Text.jsx";
export function IconTextButton({
  icon: Icon,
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
  const isDisabled2 = isDisabled || loading;
  const className2 =
    size === "small" ? "w-4 h-4" : size === "medium" ? "w-5 h-5" : "";
  const paddingClassName =
    Icon && text && size === "medium"
      ? iconPosition === "first"
        ? "ps-3 pe-4"
        : "ps-4 pe-3"
      : "";
  return (
    <button
      disabled={isDisabled2}
      className={joinClassNames(
        "justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors overflow-hidden relative px-2",
        className,
        size === "small"
          ? "h-9 rounded-md"
          : size === "medium"
            ? "h-11 rounded-xl"
            : "",
        paddingClassName,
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
      <Text
        position="absolute"
        fullWidth
        edges="all"
        transition="opacity"
        behind
        className={
          loading
            ? "bg-white opacity-25"
            : "opacity-0 sm:hover:opacity-100 sm:hover:bg-white/20 active:bg-white/25"
        }
      />
      {Icon &&
        iconPosition === "first" &&
        (loading ? (
          <RadialSpinnerIcon
            className={joinClassNames(className2, "flex-shrink-0")}
          />
        ) : (
          <Icon
            className={joinClassNames(className2, "flex-shrink-0")}
            aria-hidden="true"
          />
        ))}
      {text && (
        <Text
          tone="white"
          weight="semibold"
          layout="center"
          leading="tight"
          className={joinClassNames(
            "sm:leading-normal",
            size === "medium" ? "text-sm sm:text-base" : "",
            Icon &&
              size === "medium" &&
              (iconPosition === "first" ? "ms-2" : "me-2"),
            textClassName,
          )}
        >
          {text}
        </Text>
      )}
      {Icon &&
        iconPosition === "last" &&
        (loading ? (
          <RadialSpinnerIcon
            className={joinClassNames(className2, "flex-shrink-0")}
          />
        ) : (
          <Icon
            className={joinClassNames(className2, "flex-shrink-0")}
            aria-hidden="true"
          />
        ))}
    </button>
  );
}
