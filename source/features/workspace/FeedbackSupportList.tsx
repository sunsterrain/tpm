import { feedbackSupportItems } from "./feedbackSupportItems.ts";
import { useLingui } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { FeedbackSupportListFrame } from "./FeedbackSupportListFrame.tsx";

export function FeedbackSupportList({ showContact = true }: { showContact?: boolean }) {
  const { i18n } = useLingui();
  return (
    <div>
      <ResponsiveGrid columns={1} gap={4}>
        {feedbackSupportItems.map((feedbackSupportItem: any, index: number) =>
          showContact || feedbackSupportItem.title !== "Contact us" ? (
            <FeedbackSupportListFrame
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
            </FeedbackSupportListFrame>
          ) : null,
        )}
      </ResponsiveGrid>
    </div>
  );
}
