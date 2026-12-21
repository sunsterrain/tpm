import { HostedUserProviderApi, ReactIconsLargeSolidPackApi, Translation, HeadlessuiReact, DialogSection1, HeadlessuiReact5 } from "../ChatPage.jsx";
import * as React from "react";
export function AdminAccountMenuButtonView({
  setOpenOrgUserProfilePopup
}) {
  let {
    user,
    logout
  } = (0, HostedUserProviderApi.y)();
  return <div className={"flex items-start w-full"}>
      {[<div className={"self-center me-2"}>
          {<div className={"w-8 h-8 bg-white/20 flex items-center justify-center flex-shrink-0 rounded-full"}>
              {<ReactIconsLargeSolidPackApi.O className={"h-4 w-4 text-white"} />}
            </div>}
        </div>, <div className={"truncate"}>
          {[<div className={"block font-semibold mb-0.5"}>
              {user.profile?.firstName && user.profile?.lastName ? `${[user.profile?.firstName, user.profile?.lastName].join(" ")}` : <Translation.O id={"qhwV2C"} />}
            </div>, <div className={"break-all text-sm truncate"}>
              {user?.externalUserData?.provider ? <span className={"text-sm"}>
                  {<Translation.O id={"twilsj"} values={{
            0: user.externalUserData?.provider
          }} components={{
            0: <span className={"capitalize"} />
          }} />}
                </span> : user.email || user.externalUserID}
            </div>]}
        </div>, <HeadlessuiReact.k as={"div"} className={"relative flex text-start ms-auto"}>
          {[<HeadlessuiReact.b data-element-id={"admin-account-menu-button"} className={"relative -me-1 text-gray-100 hover:text-white transition-all inline-block group-hover:inline-block p-0.5 rounded-full hover:bg-white/20 cursor-pointer"}>
              {[<DialogSection1.C className={"w-6 h-6"} />, user.profile?.firstName && user.profile?.lastName ? null : <div className={"absolute top-0 end-1 w-1.5 h-1.5 rounded-full bg-orange-500"} />]}
            </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
              {<HeadlessuiReact.e data-element-id={"admin-account-menu"} modal={false} className={"absolute z-40 end-0 mt-2 origin-top-right -top-1/2 divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"}>
                  {<div className={"px-1 py-1 "}>
                      {[<HeadlessuiReact.d>
                          {({
                focus
              }) => <button data-element-id={"admin-account-edit-info-menu-item"} className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} relative cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md ps-2 pe-3 py-2 text-sm font-medium`} onClick={() => setOpenOrgUserProfilePopup(true)}>
                              {[<ReactIconsLargeSolidPackApi.C className={"w-4 h-4"} />, <span>{<Translation.O id={"Dx6IaP"} />}</span>, user.profile?.firstName && user.profile?.lastName ? null : <div className={"absolute top-2 start-3 w-1.5 h-1.5 rounded-full bg-orange-500"} />]}
                            </button>}
                        </HeadlessuiReact.d>, <HeadlessuiReact.d>
                          {({
                focus
              }) => <button data-element-id={"admin-account-logout-menu-item"} onClick={() => {
                window.confirm("Are you sure you want to logout?") && logout();
              }} className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md ps-2 pe-3 py-2 text-sm font-medium`}>
                              {[<ReactIconsLargeSolidPackApi.N className={"w-4 h-4"} />, <span>{<Translation.O id={"nOhz3x"} />}</span>]}
                            </button>}
                        </HeadlessuiReact.d>]}
                    </div>}
                </HeadlessuiReact.e>}
            </HeadlessuiReact5.I>]}
        </HeadlessuiReact.k>]}
    </div>;
}
