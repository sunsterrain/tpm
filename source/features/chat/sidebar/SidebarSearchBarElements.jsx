import { Button } from "../../../shared/ui/Button.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Field } from "../../../shared/ui/Field.jsx";

export function SidebarSearchField({ alwaysDark, ...props }) {
  return (
    <Field
      type="text"
      rounded="xl"
      fullWidth
      text="base"
      ps="8"
      pe="6"
      leading="normal"
      fullHeight
      noBorder
      focusRing="2"
      growToFill
      spanCols="start-1"
      spanRows="start-1"
      className={joinClassNames(
        "focus:ring-blue-600 focus:ring-inset",
        alwaysDark
          ? "placeholder:text-white/70 text-white bg-[color:--sidebar-color]"
          : "dark:placeholder:text-white/70 placeholder:text-slate-500 text-slate-900 bg-slate-900/10 dark:text-white dark:bg-[color:--sidebar-color]",
      )}
      {...props}
    />
  );
}

export function SidebarSearchIconSlot({ alwaysDark, ...props }) {
  return (
    <Text
      position="absolute"
      clickThrough
      ps="2"
      insetX="0"
      alignSelf="center"
      justifySelf="start"
      className={alwaysDark ? "text-white/70" : "dark:text-white/70 text-slate-500"}
      {...props}
    />
  );
}

export function SidebarSearchClearButton({ alwaysDark, ...props }) {
  return (
    <Button
      box="4"
      transition="all"
      position="absolute"
      ms="auto"
      me="2"
      outlineColor="blue"
      alignSelf="center"
      insetX="0"
      justifySelf="end"
      className={alwaysDark ? "text-white" : "dark:text-white text-slate-500"}
      {...props}
    />
  );
}
