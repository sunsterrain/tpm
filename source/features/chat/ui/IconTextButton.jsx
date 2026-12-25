import { RadialSpinnerIcon } from "../../../shared/icons/RadialSpinnerIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ButtonHoverLayer, IconTextButtonLabel } from "./IconTextButtonElements.jsx";

function getIconTextButtonStateClassName(isActive, loading, isInactive) {
  if (isActive) return "bg-blue-700 text-white";
  if (loading) return "bg-blue-600 text-white";
  if (isInactive) return "text-neutral-400 bg-gray-200";
  return "bg-blue-600 text-white";
}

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
  const isInactive = isDisabled || loading;
  const iconClassName = size === "small" ? "w-4 h-4" : size === "medium" ? "w-5 h-5" : "";
  const paddingClassName =
    Icon && text && size === "medium" ? (iconPosition === "first" ? "ps-3 pe-4" : "ps-4 pe-3") : "";
  return (
    <button
      disabled={isInactive}
      className={joinClassNames(
        "justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors overflow-hidden relative px-2",
        className,
        size === "small" ? "h-9 rounded-md" : size === "medium" ? "h-11 rounded-xl" : "",
        paddingClassName,
        getIconTextButtonStateClassName(isActive, loading, isInactive),
      )}
      onClick={onClick}
      {...rest}
    >
      <ButtonHoverLayer
        className={
          loading
            ? "bg-white opacity-25"
            : "opacity-0 sm:hover:opacity-100 sm:hover:bg-white/20 active:bg-white/25"
        }
      />
      {Icon &&
        iconPosition === "first" &&
        (loading ? (
          <RadialSpinnerIcon className={joinClassNames(iconClassName, "flex-shrink-0")} />
        ) : (
          <Icon className={joinClassNames(iconClassName, "flex-shrink-0")} aria-hidden="true" />
        ))}
      {text && (
        <IconTextButtonLabel
          className={joinClassNames(
            "sm:leading-normal",
            size === "medium" ? "text-sm sm:text-base" : "",
            Icon && size === "medium" && (iconPosition === "first" ? "ms-2" : "me-2"),
            textClassName,
          )}
        >
          {text}
        </IconTextButtonLabel>
      )}
      {Icon &&
        iconPosition === "last" &&
        (loading ? (
          <RadialSpinnerIcon className={joinClassNames(iconClassName, "flex-shrink-0")} />
        ) : (
          <Icon className={joinClassNames(iconClassName, "flex-shrink-0")} aria-hidden="true" />
        ))}
    </button>
  );
}
