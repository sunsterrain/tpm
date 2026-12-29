import { decodeJwt } from "jose";
import Cookies from "js-cookie";

export const decodeJwtOrNull: any = (cloudToken: string | undefined) => {
  if (!cloudToken) return null;
  try {
    return decodeJwt(cloudToken);
  } catch {
    return null;
  }
};

export const clampPercent = (percent: string | undefined) => {
  const numericPercent = Number(percent);
  return Number.isFinite(numericPercent) ? Math.min(100, Math.max(0, numericPercent)) : 0;
};

export const readCloudUserFromCookie = (cookieName: string) => {
  const cloudToken = Cookies.get(cookieName);
  if (!cloudToken) return null;
  const user = decodeJwtOrNull(cloudToken)?.user;
  return user?.id ? user : null;
};

export const isAnonymousCloudUser = () =>
  readCloudUserFromCookie("typingmindcloud_token")?.externalUserID === "anonymous";
