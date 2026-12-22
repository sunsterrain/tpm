import { feedbackSupportItems } from "../ChatPage.jsx";
import { useLingui } from "@lingui/react";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function FeedbackSupportItemView({ showContact = true }) {
  let { i18n } = useLingui();
  return (
    <div>
      <ResponsiveGrid columns={1} gap={4}>
        {feedbackSupportItems.map((feedbackSupportItem, index) =>
          showContact || feedbackSupportItem.title !== "Contact us" ? (
            <a
              data-element-id="feedback-support-item"
              data-element-key={feedbackSupportItem.link}
              href={feedbackSupportItem.link}
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:bg-gray-100 transition"
              target="_blank"
              key={index}
            >
              <Row spaceX="2">
                <Text scale="xl2">{feedbackSupportItem.emoji}</Text>
                <div>
                  <Heading scale="lg" weight="semibold">
                    {i18n._(feedbackSupportItem.title)}
                  </Heading>
                  <Paragraph scale="sm" tone="captionGray">
                    {i18n._(feedbackSupportItem.subtitle)}
                  </Paragraph>
                </div>
              </Row>
            </a>
          ) : null,
        )}
      </ResponsiveGrid>
    </div>
  );
}
