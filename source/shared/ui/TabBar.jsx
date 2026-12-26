import { joinClassNames } from "../utils/joinClassNames.ts";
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
        inline ? "shrink-0" : "w-full border-b border-slate-200 dark:border-white/20",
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
            py="4"
            borderBottom="2"
            selected={selectedTab?.id === tab.id}
            theme={theme}
            onClick={() => setSelectedTab(tab)}
            disabled={disabled}
          >
            <Text scale="sm" weight="semibold" nowrap>
              {tab.label}
            </Text>
            {tab.hasIndicator ? (
              tab.indicatorStatus === "error" ? (
                <TabCornerDot fill="dot">
                  <Text rounded="full" position="absolute" fill="dot" edges="all" ping />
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
