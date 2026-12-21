import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ServerHostConfigContextApi, HostedUserProviderApi, DialogApi, Translation, ThemedButtonApi, Locale } from "../ChatPage.jsx";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
export function AdminSessionExpiredDialogView({
  open,
  setOpen,
  email
}) {
  let a = (0, ServerHostConfigContextApi.H)(),
    {
      logout
    } = (0, HostedUserProviderApi.y)();
  return <DialogApi.f data-element-id={"admin-session-expired-dialog"} open={open} setOpen={setOpen} showCloseButton={false} wide={true}>
      {[<h2 className={"text-center text-xl font-semibold mb-4"}>
          {<Translation.O id={"pFx4po"} />}
        </h2>, <div className={"max-w-xl mx-auto text-center text-sm"}>
          {[<div className={"my-4 text-gray-500 space-y-2"}>
              {<div>
                  {<Translation.O id={"7d8atd"} values={{
            email
          }} components={{
            0: <b />
          }} />}
                </div>}
            </div>, <OrganizationLogin defaultEmail={email} allowChangeEmail={!email} hostConfig={a} onLoggedIn={() => {
        window.location.reload();
      }} />, <ThemedButton data-element-id={"admin-session-expired-switch-account-button"} theme={"red"} onClick={e => {
        window.confirm(Locale.f._({
          id: "Zm8yYe"
        })) && (e.target.setAttribute("disabled", "true"), logout());
      }}>
              {<span>{<Translation.O id={"hOoqkh"} />}</span>}
            </ThemedButton>]}
        </div>]}
    </DialogApi.f>;
}
