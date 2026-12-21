import { feedbackSupportItems } from "../ChatPage.jsx";
import { useLingui } from "@lingui/react";
export function FeedbackSupportItemView({ showContact = !0 }) {
  let { i18n } = useLingui();
  return (
    <div>
      <div className="grid grid-cols-1 gap-4">
        {feedbackSupportItems.map((s, a) =>
          showContact || "Contact us" !== s.title ? (
            <a
              data-element-id="feedback-support-item"
              data-element-key={s.link}
              href={s.link}
              className="block p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:bg-gray-100 transition"
              target="_blank"
              key={a}
            >
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{s.emoji}</span>
                <div>
                  <h2 className="text-lg font-semibold">{i18n._(s.title)}</h2>
                  <p className="text-sm text-gray-500">{i18n._(s.subtitle)}</p>
                </div>
              </div>
            </a>
          ) : null,
        )}
      </div>
    </div>
  );
}
