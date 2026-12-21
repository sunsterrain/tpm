import { feedbackSupportItems } from "../ChatPage.jsx";
import { useLingui } from "@lingui/react";
import { FeedbackSupportItem } from "../components/links/FeedbackSupportItem.jsx";
export function FeedbackSupportItemView({ showContact = !0 }) {
  let { i18n } = useLingui();
  return (
    <div>
      <div className="grid grid-cols-1 gap-4">
        {feedbackSupportItems.map((feedbackSupportItem, index) =>
          showContact || "Contact us" !== feedbackSupportItem.title ? (
            <FeedbackSupportItem
              data-element-key={feedbackSupportItem.link}
              href={feedbackSupportItem.link}
              target="_blank"
              key={index}
            >
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{feedbackSupportItem.emoji}</span>
                <div>
                  <h2 className="text-lg font-semibold">
                    {i18n._(feedbackSupportItem.title)}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {i18n._(feedbackSupportItem.subtitle)}
                  </p>
                </div>
              </div>
            </FeedbackSupportItem>
          ) : null,
        )}
      </div>
    </div>
  );
}
