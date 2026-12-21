import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let MountEffectHookApi;
var React = ReactImport;
MountEffectHookApi = {
  f: function (e) {
    (0, React.useEffect)(e, []);
  }
};
export { MountEffectHookApi };
export const MountEffectHook = MountEffectHookApi.f;
