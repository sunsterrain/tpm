import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";

export function RewriteButton({ isBlackVariant, ...props }) {
  return (
    <Button
      weight="medium"
      layout="row"
      gap="1.5"
      scale="xs"
      padding="chip"
      wrap="nowrap"
      position="relative"
      focusOutline="blueStrong"
      className={
        isBlackVariant
          ? "enabled:hover:bg-white/10"
          : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700"
      }
      {...props}
    />
  );
}

export function RewriteOptionsMenuButton({ isBlackVariant, ...props }) {
  return (
    <MenuTrigger
      layout="rowCenter"
      focusOutline="blueStrong"
      position="relative"
      sideLine="start"
      className={
        isBlackVariant
          ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10"
          : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700"
      }
      {...props}
    />
  );
}

export function RewriteActionsPanel({ isBlackVariant, ...props }) {
  return (
    <Box
      as="fieldset"
      layout="row"
      noShrink
      rounded="md"
      bordered
      h="7"
      fadedWhenDisabled
      className={
        isBlackVariant
          ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white/20"
          : "border-gray-200 bg-white text-gray-700 dark:border-gray-500 dark:bg-zinc-900 dark:text-gray-200"
      }
      {...props}
    />
  );
}
