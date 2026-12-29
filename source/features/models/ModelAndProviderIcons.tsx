import { Box } from "../../shared/ui/Box.tsx";
import { ChipIcon } from "../providers/ChipIcon.tsx";
import { OpenAIModelIcon } from "../providers/OpenAIModelIcon.tsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ProviderLogoTile(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      noShrink
      overflow="hidden"
      fill="white"
      {...props}
    />
  );
}

function AnthropicModelIcon({ className }: { className: string }) {
  return (
    <div className={className || "bg-[#c49d7f] w-8 h-8 flex items-center justify-center"}>
      <SvgIcon w="6" viewBox="0 0 46 32" fill="none">
        <path
          d="M32.73 0h-6.945L38.45 32h6.945L32.73 0ZM12.665 0 0 32h7.082l2.59-6.72h13.25l2.59 6.72h7.082L19.929 0h-7.264Zm-.702 19.337 4.334-11.246 4.334 11.246h-8.668Z"
          fill="#000000"
        />
      </SvgIcon>
    </div>
  );
}

const COMPACT_ICON_SIZE_CLASS_NAMES = {
  "rounded-medium": "w-8 h-8 rounded-full",
  "extra-small": "w-4 h-4 rounded-sm",
  medium: "w-9 h-9 rounded-md",
  small: "w-5 h-5  rounded-sm",
  "rounded-small": "w-7 h-7 rounded-full",
  size6: "w-6 h-6 rounded-full",
};

interface SetappIconProps {
  size:
    | "medium"
    | "rounded-small"
    | "extra-small"
    | "size6"
    | "rounded-medium"
    | "size4"
    | undefined;
}

function SetappIcon({ size }: SetappIconProps) {
  return (
    <img
      src="/assets/setapp-144x144.png"
      className={joinClassNames(
        (COMPACT_ICON_SIZE_CLASS_NAMES as any)[size!] ?? "w-6 h-6  rounded-sm",
      )}
    />
  );
}

const TILE_ICON_SIZE_CLASS_NAMES = {
  medium: "w-9 h-9 rounded-md p-1",
  "rounded-medium": "p-1 w-8 h-8 rounded-full",
  "extra-small": "w-4 h-4 rounded-full",
  small: "w-5 h-5 rounded-sm",
  "rounded-small": "w-7 h-7 rounded-full p-1",
  size6: "w-6 h-6 rounded-full p-[3.5px]",
  size4: "w-4 h-4 rounded-full",
};

const PROVIDER_ICON_SIZE_CLASS_NAMES = {
  "rounded-medium": "w-8 h-8 rounded-full",
  medium: "w-9 h-9 rounded-md",
  "extra-small": "w-4 h-4 rounded-full",
  small: "w-5 h-5  rounded-sm",
  "rounded-small": "w-7 h-7 rounded-full",
  size6: "w-6 h-6 rounded-full",
  size4: "w-4 h-4 rounded-full",
};

const PADDED_ICON_SIZE_CLASS_NAMES = {
  "rounded-medium": "w-8 h-8 rounded-full p-[6px]",
  medium: "w-9 h-9 rounded-md",
  "extra-small": "w-4 h-4 rounded-full",
  small: "w-5 h-5 rounded-sm",
  "rounded-small": "w-7 h-7 rounded-full p-[5px]",
  size6: "w-6 h-6 rounded-full p-[5px]",
  size4: "w-4 h-4 rounded-full p-[3px]",
};

interface ModelAndProviderIconsProps {
  model?: any;
  size?: "rounded-medium" | "rounded-small" | "extra-small" | "medium" | "size6" | "size4";
  defaultURL?: string;
}

export function ModelAndProviderIcons({ model, size, defaultURL }: ModelAndProviderIconsProps) {
  if (model?.startsWith("claude")) {
    return (
      <AnthropicModelIcon
        className={joinClassNames(
          "bg-[#c49d7f] flex items-center justify-center p-0.5 flex-shrink-0",
          PADDED_ICON_SIZE_CLASS_NAMES[size!] ?? "w-6 h-6 rounded-sm",
        )}
      />
    );
  }
  if (model?.startsWith("setapp")) {
    return <SetappIcon size={size} />;
  }
  if (model?.startsWith("gemini") || model?.startsWith("gemma-")) {
    return (
      <ProviderLogoTile
        className={joinClassNames(
          "dark:bg-zinc-600",
          PROVIDER_ICON_SIZE_CLASS_NAMES[size!] ?? "w-6 h-6 rounded-sm",
        )}
      >
        <Box as="img" src="/assets/gemini.webp" fullWidth fullHeight fit="contain" />
      </ProviderLogoTile>
    );
  }
  if (
    model?.startsWith("gpt-") ||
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
    ].includes(model)
  ) {
    return <OpenAIModelIcon model={model} size={size} />;
  }
  if (defaultURL) {
    return (
      <Box
        as="img"
        src={defaultURL}
        shrinkNone
        fill="white"
        fixedSize
        className={PROVIDER_ICON_SIZE_CLASS_NAMES[size!] ?? "w-6 h-6 rounded-sm"}
      />
    );
  }
  return (
    <ChipIcon
      shrinkNone
      tone="slate-500"
      backdrop="slate-200"
      className={TILE_ICON_SIZE_CLASS_NAMES[size!] ?? "p-0.5 w-6 h-6 rounded-sm"}
    />
  );
}
