export let exceedsStorageAllowance = ({
  totalUsageBytes,
  limitUsageBytes,
} = {}) => totalUsageBytes / limitUsageBytes > 1.1;
