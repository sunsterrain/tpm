import { FormTitle } from "../../../shared/ui/FormTitle.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ReactNode, RefObject } from "react";

interface AccountSecurityCardProps {
  sectionRef: RefObject<any>;
  cardRef: RefObject<any>;
  sectionEndRef: RefObject<any>;
  children: ReactNode;
}

/** The frame around the account security screens. */
export function AccountSecurityCard({
  sectionRef,
  cardRef,
  sectionEndRef,
  children,
}: AccountSecurityCardProps) {
  return (
    <section
      ref={sectionRef}
      id="account-security"
      data-element-id="account-security-section"
      aria-labelledby="account-security-title"
      className="scroll-mt-4"
    >
      <FormTitle id="account-security-title" tabIndex={-1} outline="none">
        <Trans id="a3LDKx" /* Security */ />
      </FormTitle>
      <Stack
        ref={cardRef}
        data-element-id="account-security-card"
        padding="4"
        mt="3"
        surface="borderedCard"
      >
        {children}
      </Stack>
      <div ref={sectionEndRef} aria-hidden="true" />
    </section>
  );
}
