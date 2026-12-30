import { AccountName, AccountSignInSource } from "../../shared/ui/AccountIdentity.tsx";

import { AccountMenuSection } from "../../shared/ui/layout/AccountMenuSection.tsx";

export function UserSummary({ user }: { user: any }) {
  if (user) {
    return (
      <AccountMenuSection>
        <div className="block font-semibold mb-0.5 text-white/80">
          <span>
            <AccountName user={user} />
          </span>
        </div>
        <div className="text-xs text-white/50 break-all">
          <AccountSignInSource user={user} />
        </div>
      </AccountMenuSection>
    );
  }
  return null;
}
