import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { MountEffectHookApi, HeadlessuiReact5 } from "../ChatPage.jsx";
export function DelayEnterView({
  className,
  delay = 0,
  style: style2,
  enter,
  enterFrom,
  enterTo,
  leave,
  leaveFrom,
  leaveTo,
  children
}) {
  let [show, setShow] = (0, React.useState)(false);
  return (0, MountEffectHook)(() => {
    setTimeout(() => {
      setShow(true);
    }, delay);
  }), <HeadlessuiReact5.I as={"div"} className={className} style={style2} appear={true} show={show} enter={enter} enterFrom={enterFrom} enterTo={enterTo} leave={leave} leaveFrom={leaveFrom} leaveTo={leaveTo}>
        {children}
      </HeadlessuiReact5.I>;
}
