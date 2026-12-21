import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedBadgeApi as ThemedBadgeApiImport } from "../ui/ThemedBadge.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "../ui/LabeledCheckbox.jsx";
import { ArrowRightIconApi as ArrowRightIconApiImport } from "../icons/ArrowRightIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "../icons/ChevronRightIcon.jsx";
import { ChevronUpIconApi as ChevronUpIconApiImport } from "../icons/ChevronUpIcon.jsx";
import { TrashIconApi as TrashIconApiImport } from "../icons/TrashIcon.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "../ui/PrefixedSelect.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
import { StyledTextareaApi as StyledTextareaApiImport } from "../ui/StyledTextarea.jsx";
import { JoinClassNamesApi as JoinClassNamesApiImport } from "../ui/JoinClassNames.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { ChatStorageSection13 as ChatStorageSection13Import } from "../ChatStorage.jsx";
import { DynamicContextManagerApi as DynamicContextManagerApiImport } from "../plugins/DynamicContextManager.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import * as ReactIconsPackage from "react-icons";
const ReactIconsImport = {
  f: ReactIconsPackage["GenIcon"]
};
let DynamicContextEndpointEditorApi;
let DynamicContextEndpointEditorSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var MountEffectHookApi = MountEffectHookApiImport;
var React = ReactImport;
var ThemedBadgeApi = ThemedBadgeApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var LabeledCheckboxApi = LabeledCheckboxApiImport;
var ArrowRightIconApi = ArrowRightIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var ChevronUpIconApi = ChevronUpIconApiImport;
var TrashIconApi = TrashIconApiImport;
var PrefixedSelectApi = PrefixedSelectApiImport;
var StyledTextInputApi = StyledTextInputApiImport;
var StyledTextareaApi = StyledTextareaApiImport;
var JoinClassNamesApi = JoinClassNamesApiImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
let g = [{
  value: "GET",
  label: "GET"
}, {
  value: "POST",
  label: "POST"
}];
import { EndpointList } from "./DynamicContextEndpointEditorParts/EndpointList.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var ChatStorageSection13 = ChatStorageSection13Import;
var DynamicContextManagerApi = DynamicContextManagerApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
DynamicContextEndpointEditorApi = {
  f: function ({
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    isOrgAdmin,
    hasCharacterIDVariable = true,
    disabled = false,
    readOnly,
    showTips = true,
    defaultSource = "http",
    additionalVariables
  }) {
    let x = (0, ChatRuntimeContextApi.s)(),
      h = async ({
        endpoint,
        variables
      }) => {
        let a = await fetch("/api/hosted/dynamic-context-endpoint-test", {
            method: "POST",
            body: JSON.stringify({
              endpoint,
              variables
            }),
            headers: {
              "Content-Type": "application/json"
            }
          }),
          s = await a.text();
        if (!a.ok) throw Error(s);
        return s;
      };
    return <div>
        {[readOnly || !showTips ? null : <div className={AccountFormStylesApi.k}>
              {[<LinguiReact.O id={"k2RpBx"} />, " ", <a data-element-id={"dynamic-context-docs-link"} target={"_blank"} rel={"noreferrer"} className={AccountFormStylesApi.Y} href={x?.serverHostConfig?.links?.docsDynamicContext || "/guides/dynamic-context"}>
                  {<LinguiReact.O id={"cer5ho"} />}
                </a>]}
            </div>, <div className={"space-y-4"}>
            {[dynamicContextEndpoints.map(e => <EndpointList endpoint={e} onDelete={() => {
          setDynamicContextEndpoints(t => t.filter(t => t.id !== e.id));
        }} hasUserIDVariable={isOrgAdmin} hasCharacterIDVariable={hasCharacterIDVariable} testFunction={isOrgAdmin ? h : DynamicContextManagerApi.V} onFieldChange={(t, a) => {
          setDynamicContextEndpoints(s => s.map(s => s.id === e.id ? {
            ...s,
            [t]: a
          } : s));
        }} disabled={disabled || readOnly} additionalVariables={additionalVariables} key={e.id} />), <div>
                {readOnly ? null : DynamicContextManagerApi.S > dynamicContextEndpoints.length ? <button data-element-id={"dynamic-context-add-endpoint-button"} type={"button"} onClick={() => {
            setDynamicContextEndpoints(e => [...e, {
              id: (0, UuidUtilitiesApi.f)(),
              name: "",
              url: "",
              source: defaultSource,
              method: "GET",
              cacheRefreshPolicy: "REFRESH_NEVER",
              cacheDurationHours: 1
            }]);
          }} className={(0, JoinClassNames)(AccountFormStylesApi.r, "inline-flex items-center gap-1.5")} disabled={disabled}>
                    {[<ChatStorageSection13.f className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"LksjCS"} />}</span>]}
                  </button> : <div className={AccountFormStylesApi.k}>{<LinguiReact.O id={"hzwvwf"} />}</div>}
              </div>]}
          </div>]}
      </div>;
  }
};
var ReactIcons = ReactIconsImport;
DynamicContextEndpointEditorSection1 = {
  t: function (e) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      child: [{
        tag: "path",
        attr: {
          d: "M5 12h14"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "m12 5 7 7-7 7"
        },
        child: []
      }]
    })(e);
  },
  o: function (e) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      child: [{
        tag: "path",
        attr: {
          d: "m6 9 6 6 6-6"
        },
        child: []
      }]
    })(e);
  },
  L: function (e) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      child: [{
        tag: "polyline",
        attr: {
          points: "16 18 22 12 16 6"
        },
        child: []
      }, {
        tag: "polyline",
        attr: {
          points: "8 6 2 12 8 18"
        },
        child: []
      }]
    })(e);
  },
  z: function (e) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      child: [{
        tag: "path",
        attr: {
          d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M14 2v4a2 2 0 0 0 2 2h4"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"
        },
        child: []
      }]
    })(e);
  },
  b: function (e) {
    return (0, ReactIcons.f)({
      tag: "svg",
      attr: {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      child: [{
        tag: "path",
        attr: {
          d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
        },
        child: []
      }, {
        tag: "path",
        attr: {
          d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
        },
        child: []
      }]
    })(e);
  }
};
export { DynamicContextEndpointEditorSection1, DynamicContextEndpointEditorApi };
export { LinguiReact, MountEffectHookApi, AccountFormStylesApi, JoinClassNamesApi, ThemedBadgeApi, ChevronUpIconApi, ConfirmationButtonApi, TrashIconApi, StyledTextInputApi, PrefixedSelectApi, StyledTextareaApi, g, LabeledCheckboxApi, ThemedButtonApi, LoadingSpinnerApi, ArrowRightIconApi, ChevronRightIconApi };
