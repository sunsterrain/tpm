import type { ComponentProps } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { Trans, useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function PricingSaleCopyCodeButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      transition="colors"
      scale="xs"
      border
      outlineOffset
      ring
      tone="white"
      outlineColor="white"
      outlineWidth="2"
      px="1.5"
      className="inline-grid border-dashed border-white/70 bg-white/15 py-0.5 font-mono hover:bg-white/25"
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
  return campaign!.isCyberMonday ? (
    <Trans id="hj7X66" /* Cyber Monday */ />
  ) : (
    <Trans id="wTzlQn" /* Black Friday */ />
  );
}

export function CouponCodeCopyButton({ code }: { code: string }) {
  const { _ } = useLingui();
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
      aria-label={_({
        id: "jbB6y5" /* Copy code {code} */,
        values: {
          code,
        },
      })}
      {...tooltip(
        _(
          isCopied
            ? {
                id: "6V3Ea3" /* Copied */,
              }
            : {
                id: "oRH1PC" /* Copy code */,
              },
        ),
      )}
    >
      <CouponButtonLabel concealed={isCopied}>{code}</CouponButtonLabel>
      {isCopied ? (
        <Text spanCols="start-1" spanRows="start-1" fontFamily="sans" aria-live="polite">
          <Trans id="6V3Ea3" /* Copied */ />
        </Text>
      ) : null}
    </PricingSaleCopyCodeButton>
  );
}
