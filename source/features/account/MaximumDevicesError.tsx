import { Trans } from "@lingui/react";
import { getIndividualAppUrl } from "../../services/browser/RuntimeEnvironment.ts";

export function MaximumDevicesError({ responseData }: { responseData: any }) {
  return (
    <div className="flex flex-col text-start gap-2">
      <div>
        <Trans id="This license key is valid but it has reached the maximum number of activated devices." />
      </div>
      <div>
        <div>
          <Trans
            id="Maximum Devices Allowed: {0}"
            values={{
              0: responseData.activationLimit,
            }}
          />
        </div>
        <div>
          <Trans
            id="Activated Devices: {0}"
            values={{
              0: responseData.activationUsage,
            }}
          />
        </div>
      </div>
      <div>
        <a
          data-element-id="settings-license-unlink-devices-link"
          href={`${getIndividualAppUrl()}/license-manager`}
          target="_blank"
          className="font-semibold underline"
        >
          <Trans id="Sign out old devices" />
        </a>
      </div>
      <div>
        <Trans id="If you have previously activated this license key on other devices, sign out of them in the License Manager first." />{" "}
      </div>
      <div>
        <a
          data-element-id="settings-license-faq-link"
          className="underline"
          href="https://www.typingmind.com/faqs"
        >
          <Trans id="→ See FAQs for more information on device limits." />
        </a>
      </div>
    </div>
  );
}
