import { Column } from "../../shared/ui/Column.tsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { getIndividualAppUrl } from "../../services/browser/RuntimeEnvironment.ts";

export function MaximumDevicesError({ responseData }: { responseData: any }) {
  return (
    <Column textAlign="start" gap="2">
      <div>
        <Trans
          id="cTdBYz" /* This license key is valid but it has reached the maximum number of activated devices. */
        />
      </div>
      <div>
        <div>
          <Trans
            id="XNLbke"
            /* Maximum Devices Allowed: {0} */ values={{
              0: responseData.activationLimit,
            }}
          />
        </div>
        <div>
          <Trans
            id="gj6qzs"
            /* Activated Devices: {0} */ values={{
              0: responseData.activationUsage,
            }}
          />
        </div>
      </div>
      <div>
        <TextLink
          data-element-id="settings-license-unlink-devices-link"
          href={`${getIndividualAppUrl()}/license-manager`}
          target="_blank"
          weight="semibold"
          variant="underline"
        >
          <Trans id="r0TY50" /* Sign out old devices */ />
        </TextLink>
      </div>
      <div>
        <Trans
          id="yrJwaG" /* If you have previously activated this license key on other devices, sign out of them in th... */
        />{" "}
      </div>
      <div>
        <TextLink
          data-element-id="settings-license-faq-link"
          variant="underline"
          href="https://www.typingmind.com/faqs"
        >
          <Trans id="vXqHoZ" /* → See FAQs for more information on device limits. */ />
        </TextLink>
      </div>
    </Column>
  );
}
