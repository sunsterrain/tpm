import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { HostedUserProvider_y } from "../account/HostedUserProvider.jsx";
import { ServerHostConfigContext_H } from "../state/ServerHostConfigContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
export function AdminSessionExpiredDialogView({
  open,
  setOpen,
  email
}) {
  let a = ServerHostConfigContext_H(),
    {
      logout
    } = HostedUserProvider_y();
  return <Dialog_f data-element-id={"admin-session-expired-dialog"} open={open} setOpen={setOpen} showCloseButton={false} wide={true}>
      {[<h2 className={"text-center text-xl font-semibold mb-4"}>
          {<Trans id={"pFx4po"} />}
        </h2>, <div className={"max-w-xl mx-auto text-center text-sm"}>
          {[<div className={"my-4 text-gray-500 space-y-2"}>
              {<div>
                  {<Trans id={"7d8atd"} values={{
            email
          }} components={{
            0: <b />
          }} />}
                </div>}
            </div>, <OrganizationLogin defaultEmail={email} allowChangeEmail={!email} hostConfig={a} onLoggedIn={() => {
        window.location.reload();
      }} />, <ThemedButton data-element-id={"admin-session-expired-switch-account-button"} theme={"red"} onClick={e => {
        window.confirm(i18n._({
          id: "Zm8yYe"
        })) && (e.target.setAttribute("disabled", "true"), logout());
      }}>
              {<span>{<Trans id={"hOoqkh"} />}</span>}
            </ThemedButton>]}
        </div>]}
    </Dialog_f>;
}
