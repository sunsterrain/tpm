import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { items3 } from "../data/items3.jsx";
export function LayoutSwitcherOptionButtonView({
  onLayoutChange,
  defaultLayout = "list",
  className,
}) {
  let [state, setState] = React.useState(defaultLayout);
  return (
    <Stack
      layout="row"
      gap="1"
      fitWidth
      className={joinClassNames(
        "sm:justify-center transition-colors",
        className,
      )}
    >
      {items3.map((item) => (
        <Button
          data-element-id="layout-switcher-option-button"
          data-element-key={item.id}
          onClick={() => {
            var id;
            setState((id = item.id));
            onLayoutChange?.(id);
          }}
          rounded="md"
          transition="colors"
          padding="icon"
          box="square"
          className={joinClassNames(
            state === item.id
              ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
          )}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </Button>
      ))}
    </Stack>
  );
}
