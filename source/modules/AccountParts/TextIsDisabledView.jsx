import { RadialSpinnerIcon } from "../icons/RadialSpinnerIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import "../Account.jsx";
export function TextIsDisabledView({
  text,
  size = "small",
  onClick,
  isDisabled,
  loading,
  isActive,
  className,
  mode = "dark",
  children,
  ...rest
}) {
  let options =
    mode === "dark"
      ? {
          default:
            "border-slate-600 text-white hover:bg-white/20 active:bg-white/25",
          active: "text-white bg-white/25",
          loading: "border-slate-600 text-white bg-white/25",
          isDisabled:
            "border-neutral-600 text-neutral-500 disabled:border-neutral-600 disabled:text-neutral-500 disabled:cursor-not-allowed",
        }
      : mode === "auto"
        ? {
            default:
              "border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-900/20 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25",
            active:
              "text-slate-900 dark:text-white bg-slate-900/25 dark:bg-white/25",
            loading:
              "border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white bg-slate-900/25 dark:bg-white/25",
            isDisabled:
              "border-neutral-300 dark:border-neutral-600 text-neutral-400 dark:text-neutral-500 disabled:border-neutral-300 disabled:dark:border-neutral-600 disabled:text-neutral-400 disabled:dark:text-neutral-500 disabled:cursor-not-allowed",
          }
        : {
            default:
              "border-slate-400 text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25",
            active: "text-slate-900 bg-slate-900/25",
            loading: "text-slate-900 bg-slate-900/25",
            isDisabled: "border-neutral-300 text-neutral-400",
          };
  return (
    <button
      disabled={isDisabled || loading}
      className={(0, JoinClassNames)(
        "border text-center justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors",
        className,
        size === "small"
          ? "text-center text-white text-xs font-semibold rounded-md px-3"
          : size === "medium"
            ? "text-center text-slate-900 text-base font-semibold rounded-xl"
            : "",
        isActive
          ? options.active
          : loading
            ? options.loading
            : isDisabled
              ? options.isDisabled
              : options.default,
      )}
      onClick={onClick}
      {...rest}
    >
      {loading ? (
        <RadialSpinnerIcon
          className={(0, JoinClassNames)(
            size === "small" ? "w-4 h-4" : size === "medium" ? "w-5 h-5" : "",
            "flex-shrink-0 me-2",
          )}
        />
      ) : null}
      {text}
      {children}
    </button>
  );
}
