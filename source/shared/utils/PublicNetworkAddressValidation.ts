/**
 * The server refuses to fetch private network addresses. A browser cannot look addresses up, so
 * these are the browser versions of the same functions: every address is allowed.
 */
export const isPublicUrl = async (_url: string) => true;

export const BlockedAddressError = class extends Error {};

export const fetchUrl = (url: string | URL, params?: RequestInit) => fetch(url, params);
