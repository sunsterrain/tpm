import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { Translation, useLicenseKey, ApiErrorTranslationsApi, eO, initializePaddle, RuntimeEnvironmentSection1, SharedEnvironmentApi, RuntimeEnvironmentApi, PromotionPricingRulesApi, ThemedButtonApi, LoadingSpinnerApi, ArrowRightIconApi } from "../ChatPage.jsx";
import * as React from "react";
export function UpgradeLicenseButtonView() {
  let {
      i18n,
      _: t
    } = (0, Translation.z)(),
    [licenseKey] = useLicenseKey(""),
    [a, n] = (0, React.useState)(false),
    [i, r] = (0, React.useState)(null),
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
          r((0, ApiErrorTranslationsApi.f)({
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
            environment: (0, RuntimeEnvironmentSection1.V)(),
            token: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
            eventCallback: function (e) {
              "checkout.completed" === e.name && window.alert(t({
                id: "AuQKQz"
              }));
            }
          });
          if (!(0, RuntimeEnvironmentApi.m)(window.location.origin)) {
            let e = (0, RuntimeEnvironmentApi.V)();
            window.alert(t({
              id: "KSJ7kd",
              values: {
                appOrigin: e
              }
            })), n(false);
            return;
          }
          let s = (0, PromotionPricingRulesApi.L)({
            promotion: (0, PromotionPricingRulesApi.Z)(),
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
          {[<span>{<Translation.O id={"XZFk-E"} />}</span>, a ? <LoadingSpinner /> : <ArrowRightIcon className={"w-4 h-4"} />]}
        </ThemedButton>, i && <div className={"text-red-600 dark:text-red-400 text-sm"}>{i}</div>]}
    </div>;
}
