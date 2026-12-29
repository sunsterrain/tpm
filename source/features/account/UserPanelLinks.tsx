import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { LanguageButton } from "../settings/LanguageButton.tsx";
import { DarkModeButton } from "../settings/DarkModeButton.tsx";
import type { HostConfig } from "../../shared/types";

export function UserPanelLinks({ hostConfig }: { hostConfig: HostConfig }) {
  return (
    <Stack padding="4">
      <SplitRow gap="2">
        <Box textSize="fine" leading="4">
          <Stack tone="whiteFaint" weight="normal" textAlign="start">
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
                <TextLink
                  data-element-id="user-panel-contact-link"
                  variant="hoverUnderline"
                  className="font-normal"
                  href="/contact"
                  target="_blank"
                >
                  <Trans id="jfC_xh" /* Contact */ />
                </TextLink>
              </>
            )}
          </Stack>
          {hostConfig.hosted ? (
            <Box tone="whiteFaint">
              <TextLink
                data-element-id="user-panel-privacy-link"
                variant="hoverUnderline"
                href={hostConfig?.links?.privacy || "#"}
                target="_blank"
              >
                <Trans id="rjGI_Q" /* Privacy */ />
              </TextLink>
              {" | "}
              <TextLink
                data-element-id="user-panel-terms-link"
                variant="hoverUnderline"
                href={hostConfig?.links?.terms || "#"}
                target="_blank"
              >
                <Trans id="4Y5H-g" /* Terms */ />
              </TextLink>
              {hostConfig?.links?.faqs ? (
                <>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-faqs-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.faqs || "#"}
                    target="_blank"
                  >
                    <Trans id="aJ4pMe" /* FAQs */ />
                  </TextLink>
                </>
              ) : null}
              {hostConfig?.links?.docs ? (
                <>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-docs-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.docs || "#"}
                    target="_blank"
                  >
                    <Trans id="TbjyhA" /* Docs */ />
                  </TextLink>
                </>
              ) : null}
              {hostConfig?.links?.contact ? (
                <>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-contact-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.contact || "#"}
                    target="_blank"
                  >
                    <Trans id="jfC_xh" /* Contact */ />
                  </TextLink>
                </>
              ) : null}
              {hostConfig?.links?.about ? (
                <>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-about-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.about || "#"}
                    target="_blank"
                  >
                    <Trans id="uyJsf6" /* About */ />
                  </TextLink>
                </>
              ) : null}
              {hostConfig.managed ? (
                hostConfig?.links?.admin === false ? null : (
                  <>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-admin-link"
                      variant="hoverUnderline"
                      href="/admin"
                      target="_blank"
                    >
                      <Trans id="U3pytU" /* Admin */ />
                    </TextLink>
                  </>
                )
              ) : null}
            </Box>
          ) : (
            <Stack tone="whiteFaint" textAlign="start" weight="normal">
              <TextLink
                data-element-id="user-panel-privacy-link"
                variant="hoverUnderline"
                href="/privacy"
                target="_blank"
              >
                <Trans id="rjGI_Q" /* Privacy */ />
              </TextLink>
              {" | "}
              <TextLink
                data-element-id="user-panel-terms-link"
                variant="hoverUnderline"
                href="/terms"
                target="_blank"
              >
                <Trans id="4Y5H-g" /* Terms */ />
              </TextLink>
              {" | "}
              <TextLink
                data-element-id="user-panel-faqs-link"
                variant="hoverUnderline"
                href="/faqs"
                target="_blank"
              >
                <Trans id="aJ4pMe" /* FAQs */ />
              </TextLink>
              {" | "}
              <TextLink
                data-element-id="user-panel-docs-link"
                variant="hoverUnderline"
                href="https://docs.typingmind.com"
                target="_blank"
              >
                <Trans id="TbjyhA" /* Docs */ />
              </TextLink>
            </Stack>
          )}
        </Box>
        <CenteredRow gap="2">
          {isChatFeatureEnabled("changeUILanguage", hostConfig.chatFeatures) ? (
            <LanguageButton />
          ) : null}
          <DarkModeButton />
        </CenteredRow>
      </SplitRow>
    </Stack>
  );
}
