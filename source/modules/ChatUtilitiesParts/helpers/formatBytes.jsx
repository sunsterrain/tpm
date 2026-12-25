export const formatBytes = (byteCount, decimals = 2) => {
  if (byteCount === 0) return "0 Bytes";
  const unitIndex = Math.floor(Math.log(byteCount) / Math.log(1e3));
  return `${parseFloat((byteCount / Math.pow(1e3, unitIndex)).toFixed(decimals < 0 ? 0 : decimals))} ${["Bytes", "KB", "MB", "GB", "TB"][unitIndex]}`;
};
