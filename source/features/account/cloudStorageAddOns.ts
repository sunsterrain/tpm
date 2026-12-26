import SharedEnvironment from "../../services/api/SharedEnvironment.ts";

/** The extra cloud storage a subscriber can buy. The price ids come from the build's environment settings. */
export const CLOUD_STORAGE_ADDON_OPTIONS = [
  {
    priceId: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_ADD_1GB_CLOUD_STORAGE_PRICE_ID,
    label: "1 GB Monthly",
    storage: "1GB",
    storageGB: 1,
    interval: "month",
    displayPrice: "$10/month",
    allowQuantity: true,
    unitPrice: "$10",
  },
  {
    priceId: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_ADD_1GB_YEARLY_CLOUD_STORAGE_PRICE_ID,
    label: "1 GB Yearly",
    storage: "1GB",
    storageGB: 1,
    interval: "year",
    displayPrice: "$50/year",
    allowQuantity: true,
    unitPrice: "$50",
  },
  {
    priceId: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_ADD_5GB_CLOUD_STORAGE_PRICE_ID,
    label: "5 GB Monthly",
    storage: "5GB",
    storageGB: 5,
    interval: "month",
    displayPrice: "$20/month",
    allowQuantity: true,
    unitPrice: "$20",
  },
  {
    priceId: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_ADD_5GB_YEARLY_CLOUD_STORAGE_PRICE_ID,
    label: "5 GB Yearly",
    storage: "5GB",
    storageGB: 5,
    interval: "year",
    displayPrice: "$100/year",
    allowQuantity: true,
    unitPrice: "$100",
  },
];
