export const formatBytes = (value2, value3 = 2) => {
  if (value2 === 0) return "0 Bytes";
  const value4 = Math.floor(Math.log(value2) / Math.log(1e3));
  return `${parseFloat((value2 / Math.pow(1e3, value4)).toFixed(value3 < 0 ? 0 : value3))} ${["Bytes", "KB", "MB", "GB", "TB"][value4]}`;
};
