import { CloudFilledIcon } from "../icons/CloudFilledIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ChatUtilitiesApi, HostedUserProviderApi, MountEffectHookApi, Translation, UserView, LoadingSpinnerApi, ConfirmationButtonApi, Locale, ReactIconsStrokePackApi, UserOutlineIconApi, CloudFilledIconApi, WorkspaceQuickSyncButtonView, ChatPageView26, ReactIconsLargeSolidPackApi, AccountSection4, ReactIconsFiveGlyphPackApi, DialogSection1, AdminSupportButtonView, SendFeedbackButtonView, DarkModeButtonView, DialogApi } from "../ChatPage.jsx";
import * as React from "react";
import { UserProfileImageView } from "./UserProfileImageView.jsx";
import { LicenseUserUpgradeButtonView } from "./LicenseUserUpgradeButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LanguageButtonView } from "./LanguageButtonView.jsx";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
export function UserPanel({
  hostConfig,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup
}) {
  let {
      showLicenseKeyButton,
      showAPIKeysButton
    } = (0, ChatUtilitiesApi.uN)(hostConfig),
    [c, u] = (0, React.useState)(false),
    {
      user,
      loadUser,
      logout,
      cloudTokenPayload,
      logoutCloudSyncOnly,
      clearAllLocalData
    } = (0, HostedUserProviderApi.y)(),
    [w, y] = (0, React.useState)(false),
    [k, N] = (0, React.useState)(false),
    C = hostConfig?.managed && !hostConfig.allowGuests,
    _ = !user || user?.externalUserID === "anonymous" && hostConfig?.publicModeAllowLogin,
    O = !C || cloudTokenPayload?.user,
    S = user || hostConfig?.currentUser,
    L = (0, React.useMemo)(() => !!cloudTokenPayload?.user || !!S && !hostConfig.allowGuests, [cloudTokenPayload, S, hostConfig]);
  (0, MountEffectHook)(() => {
    C && loadUser();
  });
  let M = async () => {
      N(true), logoutCloudSyncOnly(), S ? logout() : u(true);
    },
    I = hostConfig?.name;
  return hostConfig ? <div>
      {[<div className={"p-4"}>
          {[<div className={"flex items-center justify-between gap-4 "}>
              {[<div className={"flex items-center justify-start gap-4"}>
                  {[<button data-element-id={"user-panel-avatar-button"} className={"cursor-default h-11 md:h-14 px-0.5 p-1 md:py-2 aspect-square rounded-xl flex-col justify-center items-center gap-1.5 inline-flex bg-white/20 focus:outline-0"}>
                      {[<UserProfileImageView />, <span className={"sr-only"}>
                          {<Translation.O id={"7PzzBU"} />}
                        </span>]}
                    </button>, C ? <UserView user={S} /> : <LicenseUserUpgradeButtonView licensePayload={licensePayload} cloudTokenPayload={cloudTokenPayload} onUpgradeClick={() => setOpenBuy(true)} />]}
                </div>, L ? k ? <span className={"text-white/50"}>{<LoadingSpinner />}</span> : <ConfirmationButton data-element-id={"user-panel-logout-button"} className={"cursor-default text-red-400"} onConfirmed={M}>
                      {<span data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
            id: "nOhz3x"
          })} className={"w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition hover:text-red-500 text-white/50 cursor-default"}>
                          {<ReactIconsStrokePackApi.b className={"w-5 h-5 -ms-1"} />}
                        </span>}
                    </ConfirmationButton> : null]}
            </div>, <div className={"space-y-2 mt-4"}>
              {[C ? S ? <button data-element-id={"user-panel-account-button"} onClick={() => setOpenAccountPopup("profile")} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-between gap-2"}>
                      {<span className={"flex items-center justify-start gap-2"}>
                          {[<UserOutlineIcon className={"h-4 w-4 text-gray-300"} />, <span>{<Translation.O id={"AeXO77"} />}</span>]}
                        </span>}
                    </button> : _ ? <button data-element-id={"user-panel-org-login-button"} onClick={() => y(true)} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-between gap-2"}>
                      {<span className={"flex items-center justify-start gap-2"}>
                          {[<span>{"→"}</span>, <span>
                              {<Translation.O id={"BmQS0i"} values={{
                workspaceName: I
              }} />}
                            </span>]}
                        </span>}
                    </button> : null : null, O ? cloudTokenPayload?.user ? <div className={"w-full text-white/80 rounded-md bg-white/10 flex items-center justify-between gap-0"}>
                      {[<button data-element-id={"user-panel-backup-sync-button"} onClick={() => setOpenBackupSync(true)} className={"cursor-default px-4 py-2 flex-1 text-start hover:bg-white/20 transition-colors rounded-md flex items-center justify-start gap-2"}>
                          {[<CloudFilledIcon className={"h-4 w-4 text-blue-500"} />, <span>{<Translation.O id={"l51yT8"} />}</span>]}
                        </button>, <span className={"flex items-center gap-1 w-10 h-8 justify-center"}>
                          {[<WorkspaceQuickSyncButtonView />, <ChatPageView26 />]}
                        </span>]}
                    </div> : <button data-element-id={"user-panel-cloud-login-button"} onClick={() => setOpenCloudLoginPopup(true)} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-between gap-2"}>
                      {[<span className={"flex items-center justify-start gap-2"}>
                          {[<CloudFilledIcon className={"h-4 w-4 text-blue-500"} />, <span>{<Translation.O id={"5z2_lU"} />}</span>]}
                        </span>, <ChatPageView26 />]}
                    </button> : null, showLicenseKeyButton || showAPIKeysButton ? <div className={"flex items-center justify-center gap-2"}>
                    {[showLicenseKeyButton ? <button data-element-id={"user-panel-license-key-button"} onClick={() => setOpenBuy(true)} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"}>
                          {[<ReactIconsLargeSolidPackApi.I className={"h-4 w-4 text-orange-500"} />, <span>{<Translation.O id={"4o_F78"} />}</span>]}
                        </button> : null, showAPIKeysButton ? <button data-element-id={"user-panel-api-keys-button"} onClick={() => setOpenAPIKeysPopup(true)} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"}>
                          {[<AccountSection4.i className={"h-4 w-4 text-yellow-500"} />, <span>{<Translation.O id={"FfSJ1Y"} />}</span>]}
                        </button> : null]}
                  </div> : null, hostConfig.hosted || hostConfig.managed ? null : <div className={"flex items-center gap-2"}>
                    {[<button data-element-id={"user-panel-support-button"} onClick={() => setOpenSupportPopup(true)} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"}>
                        {[<ReactIconsFiveGlyphPackApi.K className={"h-4 w-4 text-gray-300 shrink-0"} />, <span>
                            {licensePayload?.payload?.plan ? <Translation.O id={"UyvU3-"} /> : <Translation.O id={"kYLxGT"} />}
                          </span>]}
                      </button>, licensePayload?.payload?.plan && <a data-element-id={"user-panel-apps-link"} href={"/apps"} target={"_blank"} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"}>
                          {[<DialogSection1.o className={"h-4 w-4 text-gray-300 shrink-0"} />, <Translation.O id={"n4vt3Q"} />]}
                        </a>]}
                  </div>, hostConfig.hosted || hostConfig.managed ? null : <div className={"flex items-center gap-2"}>
                    {<a data-element-id={"user-panel-teams-link"} href={"https://custom.typingmind.com?utm_source=tm_for_team"} target={"_blank"} className={"cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"}>
                        {[<img src={"/logo.png"} className={"h-4 w-4 rounded-sm"} />, <span>{<Translation.O id={"qKkQ0P"} />}</span>]}
                      </a>}
                  </div>, hostConfig.hosted ? hostConfig?.links?.supportIframeURL ? <AdminSupportButtonView link={hostConfig?.links?.supportIframeURL} /> : hostConfig?.links?.feedback ? <SendFeedbackButtonView link={hostConfig?.links?.feedback} /> : null : null]}
            </div>]}
        </div>, <hr className={"border-white/20"} />, <div className={"p-4"}>
          {<div className={"flex items-center justify-between gap-2"}>
              {[<div className={"text-[11px] leading-4"}>
                  {[<div className={"text-white/50 font-normal text-start"}>
                      {[hostConfig.hosted ? hostConfig.brand : <a data-element-id={"user-panel-home-link"} href={"https://typingmind.com"}>
                            {"TypingMind.com"}
                          </a>, " ", "© ", <span>{new Date().getFullYear()}</span>, hostConfig.hosted ? null : <ReactJsxRuntime.Fragment>
                            {[" | ", <a data-element-id={"user-panel-contact-link"} className={"hover:underline font-normal"} href={"/contact"} target={"_blank"}>
                                {<Translation.O id={"jfC_xh"} />}
                              </a>]}
                          </ReactJsxRuntime.Fragment>]}
                    </div>, hostConfig.hosted ? <div className={"text-white/50"}>
                        {[<a data-element-id={"user-panel-privacy-link"} className={"hover:underline"} href={hostConfig?.links?.privacy || "#"} target={"_blank"}>
                            {<Translation.O id={"rjGI_Q"} />}
                          </a>, " | ", <a data-element-id={"user-panel-terms-link"} className={"hover:underline"} href={hostConfig?.links?.terms || "#"} target={"_blank"}>
                            {<Translation.O id={"4Y5H-g"} />}
                          </a>, hostConfig?.links?.faqs ? <ReactJsxRuntime.Fragment>
                              {[" | ", <a data-element-id={"user-panel-faqs-link"} className={"hover:underline"} href={hostConfig?.links?.faqs || "#"} target={"_blank"}>
                                  {<Translation.O id={"aJ4pMe"} />}
                                </a>]}
                            </ReactJsxRuntime.Fragment> : null, hostConfig?.links?.docs ? <ReactJsxRuntime.Fragment>
                              {[" | ", <a data-element-id={"user-panel-docs-link"} className={"hover:underline"} href={hostConfig?.links?.docs || "#"} target={"_blank"}>
                                  {<Translation.O id={"TbjyhA"} />}
                                </a>]}
                            </ReactJsxRuntime.Fragment> : null, hostConfig?.links?.contact ? <ReactJsxRuntime.Fragment>
                              {[" | ", <a data-element-id={"user-panel-contact-link"} className={"hover:underline"} href={hostConfig?.links?.contact || "#"} target={"_blank"}>
                                  {<Translation.O id={"jfC_xh"} />}
                                </a>]}
                            </ReactJsxRuntime.Fragment> : null, hostConfig?.links?.about ? <ReactJsxRuntime.Fragment>
                              {[" | ", <a data-element-id={"user-panel-about-link"} className={"hover:underline"} href={hostConfig?.links?.about || "#"} target={"_blank"}>
                                  {<Translation.O id={"uyJsf6"} />}
                                </a>]}
                            </ReactJsxRuntime.Fragment> : null, hostConfig.managed ? hostConfig?.links?.admin === false ? null : <ReactJsxRuntime.Fragment>
                                {[" | ", <a data-element-id={"user-panel-admin-link"} className={"hover:underline"} href={"/admin"} target={"_blank"}>
                                    {<Translation.O id={"U3pytU"} />}
                                  </a>]}
                              </ReactJsxRuntime.Fragment> : null]}
                      </div> : <div className={"text-white/50 text-start font-normal"}>
                        {[<a data-element-id={"user-panel-privacy-link"} className={"hover:underline"} href={"/privacy"} target={"_blank"}>
                            {<Translation.O id={"rjGI_Q"} />}
                          </a>, " | ", <a data-element-id={"user-panel-terms-link"} className={"hover:underline"} href={"/terms"} target={"_blank"}>
                            {<Translation.O id={"4Y5H-g"} />}
                          </a>, " | ", <a data-element-id={"user-panel-faqs-link"} className={"hover:underline"} href={"/faqs"} target={"_blank"}>
                            {<Translation.O id={"aJ4pMe"} />}
                          </a>, " | ", <a data-element-id={"user-panel-docs-link"} className={"hover:underline"} href={"https://docs.typingmind.com"} target={"_blank"}>
                            {<Translation.O id={"TbjyhA"} />}
                          </a>]}
                      </div>]}
                </div>, <div className={"flex items-center justify-center gap-2"}>
                  {[(0, ChatUtilitiesApi.isChatFeatureEnabled)("changeUILanguage", hostConfig.chatFeatures) ? <LanguageButtonView /> : null, <DarkModeButtonView />]}
                </div>]}
            </div>}
        </div>, <DialogApi.f data-element-id={"user-panel-clear-data-dialog"} open={c} setOpen={u} showCloseButton={false}>
          {[<div className={"text-xl font-bold mb-4"}>
              {<Translation.O id={"KTs2EY"} />}
            </div>, <div className={"my-4"}>{<Translation.O id={"LjgHYd"} />}</div>, <div className={"flex items-center justify-center gap-2 flex-wrap"}>
              {[<button data-element-id={"user-panel-clear-data-confirm-button"} onClick={async () => {
          await clearAllLocalData(), window.location.reload();
        }} type={"submit"} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"}>
                  {<span>{<Translation.O id={"DmiLNr"} />}</span>}
                </button>, <button data-element-id={"user-panel-clear-data-cancel-button"} onClick={() => {
          u(false);
        }} type={"submit"} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                  {<span>{<Translation.O id={"15ZLRx"} />}</span>}
                </button>]}
            </div>]}
        </DialogApi.f>, <DialogApi.f data-element-id={"user-panel-org-login-dialog"} open={w} setOpen={y} showCloseButton={false}>
          {[<h2 className={"text-lg text-center mb-4 font-semibold"}>
              {<Translation.O id={"BmQS0i"} values={{
          workspaceName: I
        }} />}
            </h2>, <OrganizationLogin hostConfig={hostConfig} onLoggedIn={() => {
        window.location.reload();
      }} />]}
        </DialogApi.f>]}
    </div> : null;
}
