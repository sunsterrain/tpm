import { ChatRuntimeContextApi, ProviderSettingsHookApi, Translation, ReactIconsLargeSolidPackApi } from "../ChatPage.jsx";
export function ApiKeysUnlockButtonView({
  setOpenDecrypt
}) {
  let decryptPassword = (0, ChatRuntimeContextApi.s)().decryptPassword,
    {
      providers,
      getProviderSettingsByID
    } = (0, ProviderSettingsHookApi.f)();
  return (decryptPassword && decryptPassword.length ? 0 : providers.flatMap(e => {
    let t = e.settingDefinitions || [];
    if (!t.length) return [];
    let s = getProviderSettingsByID(e.id);
    return s ? t.filter(e => "password" === e.type).map(e => s[e.name]) : [];
  }).filter(e => "string" == typeof e && e.startsWith("encrypted-")).length) > 0 ? <div className={"bg-red-900 text-white p-2 text-xs font-medium flex items-center justify-center gap-2 border-white/20 border-t"}>
      {[<div className={"text-start"}>{<Translation.O id={"HXdJo7"} />}</div>, <button data-element-id={"api-keys-unlock-button"} onClick={() => {
      setOpenDecrypt(true);
    }} className={"flex-shrink-0 cursor-default inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 transition-colors"}>
          {[<ReactIconsLargeSolidPackApi.I className={"w-4 h-4"} />, <span>{<Translation.O id={"tUYydg"} />}</span>]}
        </button>]}
    </div> : null;
}
