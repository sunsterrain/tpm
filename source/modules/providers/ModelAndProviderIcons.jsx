import "react/jsx-runtime";
import { ChipIcon } from "./ModelAndProviderIconsParts/ChipIcon.jsx";
function ModelAndProviderIconsView({ className }) {
  return (
    <div
      className={
        className || "bg-[#c49d7f] w-8 h-8 flex items-center justify-center"
      }
    >
      <svg
        className="w-6"
        viewBox="0 0 46 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32.73 0h-6.945L38.45 32h6.945L32.73 0ZM12.665 0 0 32h7.082l2.59-6.72h13.25l2.59 6.72h7.082L19.929 0h-7.264Zm-.702 19.337 4.334-11.246 4.334 11.246h-8.668Z"
          fill="#000000"
        />
      </svg>
    </div>
  );
}
import { ModelView } from "./ModelAndProviderIconsParts/ModelView.jsx";
function ModelAndProviderIconsView2({ size }) {
  return (
    <img
      src="/assets/setapp-144x144.png"
      className={(function (...args) {
        return args.filter(Boolean).join(" ");
      })(
        "rounded-medium" === size
          ? "w-8 h-8 rounded-full"
          : "extra-small" === size
            ? "w-4 h-4 rounded-sm"
            : "medium" === size
              ? "w-9 h-9 rounded-md"
              : "small" === size
                ? "w-5 h-5  rounded-sm"
                : "rounded-small" === size
                  ? "w-7 h-7 rounded-full"
                  : "size6" === size
                    ? "w-6 h-6 rounded-full"
                    : "w-6 h-6  rounded-sm",
      )}
    />
  );
}
function callback(...args) {
  return args.filter(Boolean).join(" ");
}
function ModelAndProviderIcons({ model, size, defaultURL }) {
  return model?.startsWith("claude") ? (
    <ModelAndProviderIconsView
      className={callback(
        "bg-[#c49d7f] flex items-center justify-center p-0.5 flex-shrink-0",
        "rounded-medium" === size
          ? "w-8 h-8 rounded-full p-[6px]"
          : "medium" === size
            ? "w-9 h-9 rounded-md"
            : "extra-small" === size
              ? "w-4 h-4 rounded-full"
              : "small" === size
                ? "w-5 h-5 rounded-sm"
                : "rounded-small" === size
                  ? "w-7 h-7 rounded-full p-[5px]"
                  : "size6" === size
                    ? "w-6 h-6 rounded-full p-[5px]"
                    : "size4" === size
                      ? "w-4 h-4 rounded-full p-[3px]"
                      : "w-6 h-6 rounded-sm",
      )}
    />
  ) : model?.startsWith("setapp") ? (
    <ModelAndProviderIconsView2 size={size} />
  ) : model?.startsWith("gemini") || model?.startsWith("gemma-") ? (
    <div
      className={callback(
        "overflow-hidden flex items-center justify-center shrink-0 bg-white dark:bg-zinc-600",
        "rounded-medium" === size
          ? "w-8 h-8 rounded-full"
          : "medium" === size
            ? "w-9 h-9 rounded-md"
            : "extra-small" === size
              ? "w-4 h-4 rounded-full"
              : "small" === size
                ? "w-5 h-5  rounded-sm"
                : "rounded-small" === size
                  ? "w-7 h-7 rounded-full"
                  : "size6" === size
                    ? "w-6 h-6 rounded-full"
                    : "size4" === size
                      ? "w-4 h-4 rounded-full"
                      : "w-6 h-6 rounded-sm",
      )}
    >
      <img src="/assets/gemini.webp" className="w-full h-full object-contain" />
    </div>
  ) : model?.startsWith("gpt-") ||
    [
      "gpt-3",
      "gpt-3.5",
      "gpt-3.5-turbo",
      "gpt-3.5-turbo-16k",
      "gpt-4",
      "gpt-4.1",
      "gpt-4.1-mini",
      "gpt-4.1-nano",
      "gpt-4.5-preview",
      "gpt-4o",
      "gpt-4o-mini",
      "gpt-4o-2024-08-06",
      "gpt-4o-2024-11-20",
      "chatgpt-4o-latest",
      "gpt-4-0613",
      "gpt-4-1106-preview",
      "gpt-4-turbo",
      "gpt-4-turbo-preview",
      "gpt-4-0125-preview",
      "gpt-3.5-turbo-0125",
      "gpt-3.5-turbo-1106",
      "o1-preview",
      "o1-mini",
      "o1",
      "o3-mini",
      "gpt-4o-search-preview",
      "gpt-4o-mini-search-preview",
      "o3",
      "o4-mini",
      "o1-pro",
      "codex-mini-latest",
      "o3-pro",
      "gpt-5-chat-latest",
      "gpt-5",
      "gpt-5-mini",
      "gpt-5-nano",
      "gpt-5-codex",
      "gpt-5-pro",
    ].includes(model) ? (
    <ModelView model={model} size={size} />
  ) : defaultURL ? (
    <img
      src={defaultURL}
      className={callback(
        "flex-none flex-shrink-0 bg-white",
        "rounded-medium" === size
          ? "w-8 h-8 rounded-full"
          : "extra-small" === size
            ? "w-4 h-4 rounded-full"
            : "medium" === size
              ? "w-9 h-9 rounded-md"
              : "small" === size
                ? "w-5 h-5  rounded-sm"
                : "rounded-small" === size
                  ? "w-7 h-7 rounded-full"
                  : "size6" === size
                    ? "w-6 h-6 rounded-full"
                    : "size4" === size
                      ? "w-4 h-4 rounded-full"
                      : "w-6 h-6 rounded-sm",
      )}
    />
  ) : (
    <ChipIcon
      className={callback(
        "text-slate-500 bg-slate-200 flex-shrink-0",
        "medium" === size
          ? "w-9 h-9 rounded-md p-1"
          : "rounded-medium" === size
            ? "p-1 w-8 h-8 rounded-full"
            : "extra-small" === size
              ? "w-4 h-4 rounded-full"
              : "small" === size
                ? "w-5 h-5 rounded-sm"
                : "rounded-small" === size
                  ? "w-7 h-7 rounded-full p-1"
                  : "size6" === size
                    ? "w-6 h-6 rounded-full p-[3.5px]"
                    : "size4" === size
                      ? "w-4 h-4 rounded-full"
                      : "p-0.5 w-6 h-6 rounded-sm",
      )}
    />
  );
}
export { ChipIcon };
export { ModelAndProviderIcons };
