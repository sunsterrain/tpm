import { feedbackSupportItems } from "./feedbackSupportItems.js";
import { useLingui } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { FeedbackSupportItemFrame } from "./FeedbackSupportItemFrame.jsx";

export function FeedbackSupportItem({ showContact = true }) {
  const { i18n } = useLingui();
  return (
    <div>
      <ResponsiveGrid columns={1} gap={4}>
        {feedbackSupportItems.map((feedbackSupportItem, index) =>
          showContact || feedbackSupportItem.title !== "Contact us" ? (
            <FeedbackSupportItemFrame
              data-element-id="feedback-support-item"
              data-element-key={feedbackSupportItem.link}
              href={feedbackSupportItem.link}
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
            </FeedbackSupportItemFrame>
          ) : null,
        )}
      </ResponsiveGrid>
    </div>
  );
}
