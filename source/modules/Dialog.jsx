import { ThemedButton } from "./ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactIconsPackage from "react-icons";
const ReactIconsImport = {
  f: ReactIconsPackage["GenIcon"]
};
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  N: HeadlessuiReactPackage["Dialog"],
  A: HeadlessuiReactPackage["DialogBackdrop"],
  X: HeadlessuiReactPackage["DialogPanel"],
  F: HeadlessuiReactPackage["DialogTitle"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  I: HeadlessuiReactPackage2["Transition"],
  p: HeadlessuiReactPackage2["TransitionChild"]
};
import * as ReactDraggablePackage from "react-draggable";
const ReactDraggableImport = ReactDraggablePackage;
import { PopupStackContextApi as PopupStackContextApiImport } from "./state/PopupStackContext.jsx";
let DialogSection1;
let DialogApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var React = ReactImport;
var ReactIcons = ReactIconsImport;
import { DialogView } from "./DialogParts/DialogView.jsx";
DialogSection1 = {
  J: function (t) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24"
      },
      child: [{
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"
        },
        child: []
      }]
    })(t);
  },
  D: function (t) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24"
      },
      child: [{
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"
        },
        child: []
      }]
    })(t);
  },
  u: function (t) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24"
      },
      child: [{
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z"
        },
        child: []
      }]
    })(t);
  },
  r: DialogView,
  o: function (t) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24"
      },
      child: [{
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M20 17H4V5h8V3H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h4v2h8v-2h4c1.1 0 2-.9 2-2v-3h-2v3z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "m17 14 5-5-1.41-1.41L18 10.17V3h-2v7.17l-2.59-2.58L12 9z"
        },
        child: []
      }]
    })(t);
  },
  C: function (t) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24"
      },
      child: [{
        tag: "path",
        attr: {
          fill: "none",
          d: "M0 0h24v24H0V0z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
        },
        child: []
      }]
    })(t);
  }
};
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
var ReactDraggable = ReactDraggableImport;
var PopupStackContextApi = PopupStackContextApiImport;
function c(...t) {
  return t.filter(Boolean).join(" ");
}
let FreezeView = ({
  children,
  freeze
}) => {
  let r = (0, React.useRef)(children);
  return freeze || (r.current = children), <ReactJsxRuntime.Fragment>{freeze ? r.current : children}</ReactJsxRuntime.Fragment>;
};
DialogApi = {
  f: function ({
    closeButtonText,
    showCloseButton = true,
    title,
    position,
    open,
    setOpen,
    hideOverflow = true,
    children,
    wide,
    wide2,
    wide3,
    max,
    max2,
    max3,
    customZ,
    closeButtonClassName,
    draggable = false,
    transparentBackdrop,
    padding = true,
    "data-element-id": E
  }) {
    let {
        _: C
      } = (0, LinguiReact.z)(),
      {
        openingPopupIDs,
        setOpeningPopupIDs
      } = (0, PopupStackContextApi.D)(),
      H = (0, React.useId)(),
      [z, Y] = (0, React.useState)(0),
      V = (0, React.useRef)(null);
    (0, React.useEffect)(() => {
      open || Y(0);
    }, [open]), (0, React.useEffect)(() => (open && setOpeningPopupIDs(t => [...t, H]), () => {
      setOpeningPopupIDs(t => t.includes(H) ? t.filter(t => t !== H) : t);
    }), [open, H, setOpeningPopupIDs]);
    let _ = <HeadlessuiReact2.p as={React.Fragment} enter={"ease-out duration-300"} enterFrom={"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"} enterTo={"opacity-100 translate-y-0 sm:scale-100"} leave={"ease-in duration-200"} leaveFrom={"opacity-100 translate-y-0 sm:scale-100"} leaveTo={"opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"}>
        {<HeadlessuiReact.X ref={V} data-element-id={"pop-up-modal"} className={c("inline-block w-full align-bottom bg-white dark:bg-zinc-950 rounded-3xl text-start  shadow-xl transform transition-all sm:my-8", "top" === position ? " sm:align-top" : " sm:align-middle", hideOverflow ? "overflow-hidden" : "", padding ? " sm:p-6 p-4" : "", wide ? " sm:max-w-lg" : wide2 ? "sm:max-w-xl" : wide3 ? "sm:max-w-2xl" : max ? "sm:max-w-3xl" : max2 ? "sm:max-w-5xl" : max3 ? "sm:max-w-7xl" : " sm:max-w-sm")}>
            {[draggable ? <div className={"modal-handle w-full h-6 bg-gray-100 absolute top-0 start-0 text-center flex items-center justify-center cursor-move dark:bg-zinc-700"}>
                  {<DialogView className={"w-5 h-5 text-gray-500"} />}
                </div> : null, <div>
                {[title ? <HeadlessuiReact.F data-element-id={"pop-up-modal-title"} as={"h3"} className={"text-lg text-center leading-6 font-medium text-gray-900 dark:text-white"}>
                      {title}
                    </HeadlessuiReact.F> : null, <div className={"text-gray-800 dark:text-white text-start text-sm"}>
                    {children}
                  </div>]}
              </div>, showCloseButton ? <div className={"mt-5 sm:mt-6 text-end"}>
                  {<ThemedButton data-element-id={"close-modal-button"} type={"button"} theme={"slate"} className={c(closeButtonClassName || "")} onClick={() => setOpen(false)}>
                      {closeButtonText || C({
              id: "yz7wBu"
            })}
                    </ThemedButton>}
                </div> : null]}
          </HeadlessuiReact.X>}
      </HeadlessuiReact2.p>;
    return <HeadlessuiReact2.I show={open} as={React.Fragment} className={"custom-theme"}>
        {<HeadlessuiReact.N as={"div"} data-element-id={E} className={c("fixed inset-0 overflow-y-auto w-screen", customZ || "z-[70] ")} onClose={openingPopupIDs[openingPopupIDs.length - 1] === H ? setOpen : () => {}}>
            {<div className={c("flex justify-center min-h-screen px-4 pb-20 text-center sm:block sm:p-0", "top" === position ? "items-start pt-12" : "items-center pt-4")}>
                {[<HeadlessuiReact2.p as={React.Fragment} enter={"ease-out duration-300"} enterFrom={"opacity-0"} enterTo={"opacity-100"} leave={"ease-in duration-200"} leaveFrom={"opacity-100"} leaveTo={"opacity-0"}>
                    {<HeadlessuiReact.A className={c("fixed inset-0 bg-gray-800 transition-all", transparentBackdrop ? "bg-opacity-0" : draggable && z ? " bg-opacity-10" : " bg-opacity-75")} />}
                  </HeadlessuiReact2.p>, <span className={"hidden sm:inline-block sm:align-middle sm:h-screen"} aria-hidden={"true"}>
                    {"​"}
                  </span>, <FreezeView freeze={!open}>
                    {draggable ? <ReactDraggable.default nodeRef={V} handle={".modal-handle"} onStart={() => {
              Y(t => t + 1);
            }} onStop={() => {
              Y(t => t - 1);
            }}>
                        {_}
                      </ReactDraggable.default> : _}
                  </FreezeView>]}
              </div>}
          </HeadlessuiReact.N>}
      </HeadlessuiReact2.I>;
  }
};
export { DialogApi, DialogSection1 };
export { ReactIcons };
