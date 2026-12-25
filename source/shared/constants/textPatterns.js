export const TEXT_MIME_PATTERN = /^text\/[\w.+-]+$/i;
export const PERCENT_ENCODED_BYTE_PATTERN = /^%[0-9a-f]{2}$/i;
export const PERCENT_ENCODED_SPLIT_PATTERN = /(%[0-9a-f]{2})/i;
export const DATA_URL_PATTERN = /^data:([^,]*),(.*)$/is;
