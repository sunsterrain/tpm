import { FormTitle } from "../../../shared/ui/FormTitle.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";

/** The frame around the account security screens. */
export function AccountSecurityCard({ sectionRef, cardRef, sectionEndRef, children }) {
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
