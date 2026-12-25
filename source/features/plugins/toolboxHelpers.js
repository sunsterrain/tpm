import { decodeJwt } from "jose";
import Cookies from "js-cookie";

export const decodeJwtOrNull = (cloudToken) => {
  if (!cloudToken) return null;
  try {
    return decodeJwt(cloudToken);
  } catch {
    return null;
  }
};

export const clampPercent = (percent) => {
  const numericPercent = Number(percent);
  return Number.isFinite(numericPercent) ? Math.min(100, Math.max(0, numericPercent)) : 0;
};

export const readCloudUserFromCookie = (cookieName) => {
  const cloudToken = Cookies.get(cookieName);
  if (!cloudToken) return null;
  const user = decodeJwtOrNull(cloudToken)?.user;
  return user?.id ? user : null;
};

export const isAnonymousCloudUser = () =>
  readCloudUserFromCookie("typingmindcloud_token")?.externalUserID === "anonymous";
