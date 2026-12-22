import { feedbackSupportItems } from "../ChatPage.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function FeedbackSupportItemView({ showContact = !0 }) {
  let { i18n } = useLingui();
  return (
    <div>
      <Stack layout="grid" columns="1" gap="4">
        {feedbackSupportItems.map((feedbackSupportItem, index) =>
          showContact || "Contact us" !== feedbackSupportItem.title ? (
            <a
              data-element-id="feedback-support-item"
              data-element-key={feedbackSupportItem.link}
              href={feedbackSupportItem.link}
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:bg-gray-100 transition"
              target="_blank"
              key={index}
            >
              <Stack layout="row" align="center" spaceX="2">
                <Text scale="xl2">{feedbackSupportItem.emoji}</Text>
                <div>
                  <Text as="h2" scale="lg" weight="semibold">
                    {i18n._(feedbackSupportItem.title)}
                  </Text>
                  <Text as="p" scale="sm" tone="captionGray">
                    {i18n._(feedbackSupportItem.subtitle)}
                  </Text>
                </div>
              </Stack>
            </a>
          ) : null,
        )}
      </Stack>
    </div>
  );
}
