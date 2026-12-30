import { Trans } from "@lingui/react";
import { CapitalizedText } from "./common/CapitalizedText.tsx";

/** The person's full name, or "My Account" until they have filled it in. */
export function AccountName({ user }: { user: any }) {
  const { firstName, lastName } = user.profile || {};
  return firstName && lastName ? `${firstName} ${lastName}` : <Trans id="My Account" />;
}

/** How the person signs in: the connected provider, or their email address or ID. */
export function AccountSignInSource({ user }: { user: any }) {
  const provider = user.externalUserData?.provider;
  if (!provider) return user.email || user.externalUserID;
  return (
    <span className="text-sm">
      <Trans
        id="Connected via <0>{0}</0>"
        values={{
          0: provider,
        }}
        components={{
          0: <CapitalizedText />,
        }}
      />
    </span>
  );
}
