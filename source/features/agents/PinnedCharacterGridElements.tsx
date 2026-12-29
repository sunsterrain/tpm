import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PinnedCharacterHoverArea({
  isList,
  ...props
}: Omit<TextProps, "isList"> & { isList: boolean }) {
  return (
    <Text
      rounded="lg"
      position="absolute"
      edges="all"
      transition="colors"
      behind
      className={joinClassNames(
        "group-hover:bg-slate-900/10 dark:group-hover:bg-white/20",
        isList
          ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
          : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
      )}
      {...props}
    />
  );
}

export function PinnedCharacterAvatarSlot({
  isList,
  ...props
}: Omit<ComponentProps<"div">, "isList"> & { isList: boolean }) {
  return (
    <div
      className={joinClassNames(
        isList
          ? "flex-shrink-0 flex-col justify-start items-start inline-flex"
          : "shrink basis-0 flex-col justify-start items-start flex",
      )}
      {...props}
    />
  );
}

export function PinnedCharacterLayout({
  isList,
  ...props
}: Omit<ComponentProps<"div">, "isList"> & { isList: boolean }) {
  return (
    <div
      className={joinClassNames(
        isList
          ? "w-full grid grid-cols-1 @[641px]:grid-cols-2 gap-4"
          : "grid grid-cols-2 @[641px]:grid-cols-3 @[769px]:grid-cols-4 gap-x-4 gap-y-8 w-full",
      )}
      {...props}
    />
  );
}
