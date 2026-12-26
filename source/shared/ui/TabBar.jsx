import { joinClassNames } from "../utils/joinClassNames.js";
import { Row } from "./Row.jsx";
import { Text } from "./Text.jsx";
import { TabCornerDot } from "./text/TabCornerDot.jsx";
import { UnderlinedTabButton } from "./buttons/UnderlinedTabButton.jsx";

export function TabBar({
  tabList,
  selectedTab,
  setSelectedTab,
  disabled,
  className,
  theme = "blue",
  inline = false,
  "data-element-id": elementID,
}) {
  const colorClasses = {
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
  };
  const option = colorClasses[theme] || colorClasses.blue;
  return (
    <Row
      as="ul"
      role="tablist"
      data-element-id={elementID}
      gap="2"
      overflow="auto"
      antialiased
      scrollbar
      className={joinClassNames(
        inline
          ? "shrink-0"
          : "w-full border-b border-slate-200 dark:border-white/20",
        className,
      )}
      align="none"
    >
      {tabList.map((tab) => (
        <Row as="li" justify="end" key={tab.id} align="none">
          <UnderlinedTabButton
            type="button"
            data-element-id="tab-bar-tab"
            data-element-key={tab.id}
            position="relative"
            className={joinClassNames(
              "py-4",
              selectedTab?.id === tab.id
                ? joinClassNames("border-b-2", option.active)
                : joinClassNames(
                    "border-b-2 border-transparent",
                    option.inactive,
                  ),
            )}
            onClick={() => setSelectedTab(tab)}
            disabled={disabled}
          >
            <Text scale="sm" weight="semibold" nowrap>
              {tab.label}
            </Text>
            {tab.hasIndicator ? (
              tab.indicatorStatus === "error" ? (
                <TabCornerDot fill="dot">
                  <Text
                    rounded="full"
                    position="absolute"
                    fill="dot"
                    edges="all"
                    ping
                  />
                </TabCornerDot>
              ) : (
                <TabCornerDot fill="green" />
              )
            ) : null}
          </UnderlinedTabButton>
        </Row>
      ))}
    </Row>
  );
}
