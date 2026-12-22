export const exceedsStorageAllowance = ({
  totalUsageBytes,
  limitUsageBytes,
} = {}) => totalUsageBytes / limitUsageBytes > 1.1;
