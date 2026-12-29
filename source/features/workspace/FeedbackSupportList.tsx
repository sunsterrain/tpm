import type { ComponentProps } from "react";
import { feedbackSupportItems } from "./feedbackSupportItems.ts";
import { useLingui } from "@lingui/react";

function FeedbackSupportListFrame(props: ComponentProps<"a">) {
  return (
    <a
      className="block rounded-lg p-4 bg-white transition shadow-md dark:bg-gray-900 hover:bg-gray-100"
      {...props}
    />
  );
}

export function FeedbackSupportList({ showContact = true }: { showContact?: boolean }) {
  const { i18n } = useLingui();
  return (
    <div>
      <div className="grid grid-cols-1 gap-4">
        {feedbackSupportItems.map((feedbackSupportItem: any, index: number) =>
          showContact || feedbackSupportItem.title !== "Contact us" ? (
            <FeedbackSupportListFrame
              data-element-id="feedback-support-item"
              data-element-key={feedbackSupportItem.link}
              href={feedbackSupportItem.link}
              target="_blank"
              key={index}
            >
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{feedbackSupportItem.emoji}</span>
                <div>
                  <h2 className="text-lg font-semibold">{i18n._(feedbackSupportItem.title)}</h2>
                  <p className="text-sm text-gray-500">{i18n._(feedbackSupportItem.subtitle)}</p>
                </div>
              </div>
            </FeedbackSupportListFrame>
          ) : null,
        )}
      </div>
    </div>
  );
}
