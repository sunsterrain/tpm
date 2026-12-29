import { RadialSpinnerIcon } from "../../shared/icons/RadialSpinnerIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, MouseEventHandler, ReactNode } from "react";

interface GetAccountActionButtonClassNameInput {
  isActive: boolean | undefined;
  options: { default: string; active: string; loading: string; isDisabled: string };
  loading: boolean | undefined;
  isDisabled: boolean | undefined;
}

function getAccountActionButtonClassName({
  isActive,
  options,
  loading,
  isDisabled,
}: GetAccountActionButtonClassNameInput) {
  if (isActive) return options.active;
  if (loading) return options.loading;
  if (isDisabled) return options.isDisabled;
  return options.default;
}

type AccountActionButtonProps = Omit<
  ComponentProps<"button">,
  | "text"
  | "size"
  | "onClick"
  | "isDisabled"
  | "loading"
  | "isActive"
  | "className"
  | "mode"
  | "children"
> & {
  text?: ReactNode;
  size?: "medium" | "small";
  onClick: MouseEventHandler<HTMLButtonElement>;
  isDisabled?: boolean;
  loading?: boolean;
  isActive?: boolean;
  className: string;
  mode?: "auto" | "dark";
  children: ReactNode;
};

export function AccountActionButton({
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
}: AccountActionButtonProps) {
  const options =
    mode === "dark"
      ? {
          default: "border-slate-600 text-white hover:bg-white/20 active:bg-white/25",
          active: "text-white bg-white/25",
          loading: "border-slate-600 text-white bg-white/25",
          isDisabled:
            "border-neutral-600 text-neutral-500 disabled:border-neutral-600 disabled:text-neutral-500 disabled:cursor-not-allowed",
        }
      : mode === "auto"
        ? {
            default:
              "border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-900/20 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25",
            active: "text-slate-900 dark:text-white bg-slate-900/25 dark:bg-white/25",
            loading:
              "border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white bg-slate-900/25 dark:bg-white/25",
            isDisabled:
              "border-neutral-300 dark:border-neutral-600 text-neutral-400 dark:text-neutral-500 disabled:border-neutral-300 disabled:dark:border-neutral-600 disabled:text-neutral-400 disabled:dark:text-neutral-500 disabled:cursor-not-allowed",
          }
        : {
            default: "border-slate-400 text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25",
            active: "text-slate-900 bg-slate-900/25",
            loading: "text-slate-900 bg-slate-900/25",
            isDisabled: "border-neutral-300 text-neutral-400",
          };
  return (
    <button
      disabled={isDisabled || loading}
      className={joinClassNames(
        "border text-center justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors",
        className,
        size === "small"
          ? "text-center text-white text-xs font-semibold rounded-md px-3"
          : size === "medium"
            ? "text-center text-slate-900 text-base font-semibold rounded-xl"
            : "",
        getAccountActionButtonClassName({ isActive, options, loading, isDisabled }),
      )}
      onClick={onClick}
      {...rest}
    >
      {loading ? (
        <RadialSpinnerIcon
          className={joinClassNames(
            "flex-shrink-0 me-2",
            size === "small" ? "w-4 h-4" : size === "medium" ? "w-5 h-5" : "",
          )}
        />
      ) : null}
      {text}
      {children}
    </button>
  );
}
