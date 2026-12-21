export let helper3 = (text) =>
  text?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");
