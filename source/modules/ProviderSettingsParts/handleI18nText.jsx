import { P, R, T, I } from "../ProviderSettings.jsx";
export function handleI18nText({
  i18n,
  text
}) {
  if ("string" != typeof text) return text;
  let n = P.get(text);
  if (n) return i18n._(n);
  let r = text.match(R);
  if (r) {
    let [, t] = r;
    return i18n._({
      id: "py22SY",
      values: {
        service: t
      }
    });
  }
  let i = text.match(T);
  if (i) {
    let [, t] = i;
    return i18n._({
      id: "5GTzet",
      values: {
        service: t
      }
    });
  }
  let l = text.match(I);
  if (l) {
    let [, t] = l;
    return i18n._({
      id: "D7tACg",
      values: {
        providerName: t
      }
    });
  }
  return text;
}
