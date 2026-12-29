import { Trans } from "@lingui/react";

import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { LanguageButton } from "../settings/LanguageButton.tsx";
import { DarkModeButton } from "../settings/DarkModeButton.tsx";
import type { HostConfig } from "../../shared/types";

export function UserPanelLinks({ hostConfig }: { hostConfig: HostConfig }) {
  return (
    <div className="p-4">
      <div className="flex justify-between items-center gap-2">
        <div className="text-[11px] leading-4">
          <div className="text-white/50 font-normal text-start">
            {hostConfig.hosted ? (
              hostConfig.brand
            ) : (
              <a data-element-id="user-panel-home-link" href="https://typingmind.com">
                TypingMind.com
              </a>
            )}{" "}
            {"© "}
            <span>{new Date().getFullYear()}</span>
            {hostConfig.hosted ? null : (
              <>
                {" | "}
                <a
                  data-element-id="user-panel-contact-link"
                  className="hover:underline font-normal"
                  href="/contact"
                  target="_blank"
                >
                  <Trans id="Contact" />
                </a>
              </>
            )}
          </div>
          {hostConfig.hosted ? (
            <div className="text-white/50">
              <a
                data-element-id="user-panel-privacy-link"
                className="hover:underline"
                href={hostConfig?.links?.privacy || "#"}
                target="_blank"
              >
                <Trans id="Privacy" />
              </a>
              {" | "}
              <a
                data-element-id="user-panel-terms-link"
                className="hover:underline"
                href={hostConfig?.links?.terms || "#"}
                target="_blank"
              >
                <Trans id="Terms" />
              </a>
              {hostConfig?.links?.faqs ? (
                <>
                  {" | "}
                  <a
                    data-element-id="user-panel-faqs-link"
                    className="hover:underline"
                    href={hostConfig?.links?.faqs || "#"}
                    target="_blank"
                  >
                    <Trans id="FAQs" />
                  </a>
                </>
              ) : null}
              {hostConfig?.links?.docs ? (
                <>
                  {" | "}
                  <a
                    data-element-id="user-panel-docs-link"
                    className="hover:underline"
                    href={hostConfig?.links?.docs || "#"}
                    target="_blank"
                  >
                    <Trans id="Docs" />
                  </a>
                </>
              ) : null}
              {hostConfig?.links?.contact ? (
                <>
                  {" | "}
                  <a
                    data-element-id="user-panel-contact-link"
                    className="hover:underline"
                    href={hostConfig?.links?.contact || "#"}
                    target="_blank"
                  >
                    <Trans id="Contact" />
                  </a>
                </>
              ) : null}
              {hostConfig?.links?.about ? (
                <>
                  {" | "}
                  <a
                    data-element-id="user-panel-about-link"
                    className="hover:underline"
                    href={hostConfig?.links?.about || "#"}
                    target="_blank"
                  >
                    <Trans id="About" />
                  </a>
                </>
              ) : null}
              {hostConfig.managed ? (
                hostConfig?.links?.admin === false ? null : (
                  <>
                    {" | "}
                    <a
                      data-element-id="user-panel-admin-link"
                      className="hover:underline"
                      href="/admin"
                      target="_blank"
                    >
                      <Trans id="Admin" />
                    </a>
                  </>
                )
              ) : null}
            </div>
          ) : (
            <div className="text-white/50 text-start font-normal">
              <a
                data-element-id="user-panel-privacy-link"
                className="hover:underline"
                href="/privacy"
                target="_blank"
              >
                <Trans id="Privacy" />
              </a>
              {" | "}
              <a
                data-element-id="user-panel-terms-link"
                className="hover:underline"
                href="/terms"
                target="_blank"
              >
                <Trans id="Terms" />
              </a>
              {" | "}
              <a
                data-element-id="user-panel-faqs-link"
                className="hover:underline"
                href="/faqs"
                target="_blank"
              >
                <Trans id="FAQs" />
              </a>
              {" | "}
              <a
                data-element-id="user-panel-docs-link"
                className="hover:underline"
                href="https://docs.typingmind.com"
                target="_blank"
              >
                <Trans id="Docs" />
              </a>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center gap-2">
          {isChatFeatureEnabled("changeUILanguage", hostConfig.chatFeatures) ? (
            <LanguageButton />
          ) : null}
          <DarkModeButton />
        </div>
      </div>
    </div>
  );
}
