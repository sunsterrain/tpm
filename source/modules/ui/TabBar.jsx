import { JoinClassNames } from "./JoinClassNames.jsx";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function TabBar({
  tabList,
  selectedTab,
  setSelectedTab,
  disabled,
  className,
  theme = "blue",
  inline = false,
  "data-element-id": value,
}) {
  let options = {
      blue: {
        active:
          "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500",
        inactive:
          "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
      },
      slate: {
        active:
          "border-slate-900 text-slate-900 disabled:border-neutral-400 dark:border-white dark:text-white",
        inactive:
          "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
      },
    },
    option = options[theme] || options.blue;
  return (
    <Stack
      as="ul"
      role="tablist"
      data-element-id={value}
      layout="row"
      gap="2"
      overflow="auto"
      antialiased
      scrollbar
      className={JoinClassNames(
        inline
          ? "shrink-0"
          : "w-full border-b border-slate-200 dark:border-white/20",
        className,
      )}
    >
      {tabList.map((item) => (
        <Stack as="li" layout="row" justify="end" key={item.id}>
          <Button
            type="button"
            data-element-id="tab-bar-tab"
            data-element-key={item.id}
            layout="rowStart"
            gap="1"
            padding="wide"
            cursor="pointer"
            position="relative"
            disabledCursor
            className={JoinClassNames(
              "py-4 disabled:text-neutral-400",
              selectedTab?.id === item.id
                ? JoinClassNames("border-b-2", option.active)
                : JoinClassNames(
                    "border-b-2 border-transparent",
                    option.inactive,
                  ),
            )}
            onClick={() => setSelectedTab(item)}
            disabled={disabled}
          >
            <Text scale="sm" weight="semibold" nowrap>
              {item.label}
            </Text>
            {item.hasIndicator ? (
              item.indicatorStatus === "error" ? (
                <span
                  className={JoinClassNames(
                    "absolute top-4 end-0 bg-red-500 w-2 h-2 rounded-full",
                  )}
                >
                  <span className="absolute inset-0 bg-red-500 rounded-full animate-ping" />
                </span>
              ) : (
                <span className="absolute top-4 end-0 bg-green-500 w-2 h-2 rounded-full" />
              )
            ) : null}
          </Button>
        </Stack>
      ))}
    </Stack>
  );
}
