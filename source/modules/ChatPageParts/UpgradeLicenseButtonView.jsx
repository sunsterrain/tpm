import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useLicenseKey, eO, initializePaddle } from "../ChatPage.jsx";
import { PromotionPricingRules_L, Z as PromotionPricingRules_Z } from "../marketing/PromotionPricingRules.jsx";
import { RuntimeEnvironment_m, RuntimeEnvironment_V2 } from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { RuntimeEnvironment_V } from "../state/RuntimeEnvironment.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function UpgradeLicenseButtonView() {
  let {
      i18n,
      _: t
    } = useLingui(),
    [licenseKey] = useLicenseKey(""),
    [a, n] = React.useState(false),
    [i, r] = React.useState(null),
    l = async () => {
      n(true), r("");
      try {
        let a = await fetch("/api/upgrade-license", {
          body: JSON.stringify({
            key: licenseKey
          }),
          headers: {
            "Content-Type": "application/json"
          },
          method: "POST"
        });
        if (a.status >= 400) {
          let t = await a.json();
          r(handleI18nMessage({
            i18n,
            message: t.userMessage
          }) || i18n._(eO)), n(false);
          return;
        }
        if (!a.ok) {
          r(i18n._(eO)), n(false);
          return;
        }
        let i = await a.json();
        if ("paddle" === i.paymentProvider || "migrate-from-stripe" === i.paymentProvider) {
          let e = await initializePaddle({
            environment: RuntimeEnvironment_V(),
            token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
            eventCallback: function (e) {
              "checkout.completed" === e.name && window.alert(t({
                id: "AuQKQz"
              }));
            }
          });
          if (!RuntimeEnvironment_m(window.location.origin)) {
            let e = RuntimeEnvironment_V2();
            window.alert(t({
              id: "KSJ7kd",
              values: {
                appOrigin: e
              }
            })), n(false);
            return;
          }
          let s = PromotionPricingRules_L({
            promotion: PromotionPricingRules_Z(),
            plan: i.plan
          });
          e.Checkout.open({
            settings: {
              allowLogout: false
            },
            customer: {
              id: i.previousCustomerID
            },
            items: [{
              priceId: i.priceID,
              quantity: 1
            }],
            customData: {
              licenseKeyID: i.licenseKeyID
            },
            ...(s ? {
              discountCode: s.paddleDiscountCode
            } : {})
          });
        } else i.url ? window.location.href = i.url : (r(i18n._(eO)), console.error("Unexpected response from server", i));
      } catch (error) {
        r(i18n._(eO)), console.error(error);
      }
      n(false);
    };
  return <div>
      {[<ThemedButton data-element-id={"upgrade-license-button"} onClick={l} disabled={a} className={"!text-sm"}>
          {[<span>{<Trans id={"XZFk-E"} />}</span>, a ? <LoadingSpinner /> : <ArrowRightIcon className={"w-4 h-4"} />]}
        </ThemedButton>, i && <div className={"text-red-600 dark:text-red-400 text-sm"}>{i}</div>]}
    </div>;
}
