import { type ComponentProps, useEffect, useState } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { Trans, useLingui } from "@lingui/react";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function PricingSaleCopyCodeButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-semibold transition-colors text-xs border focus-visible:outline-offset-2 focus-visible:outline text-white focus-visible:outline-white focus-visible:outline-2 px-1.5 inline-grid border-dashed border-white/70 bg-white/15 py-0.5 font-mono hover:bg-white/25"
      {...props}
    />
  );
}

function CouponButtonLabel({
  concealed,
  ...props
}: Omit<ComponentProps<"span">, "concealed"> & { concealed: boolean }) {
  return (
    <span
      className={concealed ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}
      {...props}
    />
  );
}

export function SaleCouponButton({ campaign }: { campaign: any }) {
  return campaign!.isCyberMonday ? <Trans id="Cyber Monday" /> : <Trans id="Black Friday" />;
}

export function CouponCodeCopyButton({ code }: { code: string }) {
  const { _: translate } = useLingui();
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) return;
    const timeoutID = setTimeout(() => setIsCopied(false), 1500);
    return () => clearTimeout(timeoutID);
  }, [isCopied]);
  const copyCouponCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <PricingSaleCopyCodeButton
      type="button"
      data-element-id="pricing-sale-copy-code-button"
      onClick={copyCouponCode}
      aria-label={translate("Copy code {code}", {
        code,
      })}
      {...tooltip(
        translate(
          isCopied
            ? {
                id: "Copied",
              }
            : {
                id: "Copy code (coupon)",
              },
        ),
      )}
    >
      <CouponButtonLabel concealed={isCopied}>{code}</CouponButtonLabel>
      {isCopied ? (
        <span className="col-start-1 row-start-1 font-sans" aria-live="polite">
          <Trans id="Copied" />
        </span>
      ) : null}
    </PricingSaleCopyCodeButton>
  );
}
