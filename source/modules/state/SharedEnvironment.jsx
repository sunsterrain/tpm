import * as Process from "process";
const options = {
    exports: {},
  },
  exports = options.exports;
options.exports = {
  sharedEnv: {
    get ALLOW_UNSAFE_USER_ENDPOINTS() {
      return Process.default.env.ALLOW_UNSAFE_USER_ENDPOINTS;
    },
    get APP_CLOUD_NAME() {
      return Process.default.env.APP_CLOUD_NAME;
    },
    get APP_ENV() {
      return Process.default.env.APP_ENV;
    },
    get AUTH_CALLBACK_ORIGIN() {
      return Process.default.env.AUTH_CALLBACK_ORIGIN;
    },
    get CHECKOUT_URL() {
      return Process.default.env.CHECKOUT_URL;
    },
    get DATA_CENTER_NAME() {
      return Process.default.env.DATA_CENTER_NAME;
    },
    get DEPLOYMENT_HOST_NAME() {
      return Process.default.env.DEPLOYMENT_HOST_NAME;
    },
    get ENABLE_FETCH_LOGGING() {
      return Process.default.env.ENABLE_FETCH_LOGGING;
    },
    get INDIVIDUAL_APP_URL() {
      return Process.default.env.INDIVIDUAL_APP_URL;
    },
    get INSTANCE_BASE_HOSTNAME() {
      return Process.default.env.INSTANCE_BASE_HOSTNAME;
    },
    get MARKETING_SITE_URL() {
      return Process.default.env.MARKETING_SITE_URL;
    },
    get MCP_LOG() {
      return Process.default.env.MCP_LOG;
    },
    get NEXT_PUBLIC_APP_ENV() {
      return Process.default.env.NEXT_PUBLIC_APP_ENV;
    },
    get NEXT_PUBLIC_BUILD_TIME() {
      return "1796784945257";
    },
    get NEXT_PUBLIC_CLOUD_ENDPOINT() {
      return "https://cloud.typingmind.com";
    },
    get NEXT_PUBLIC_CLOUD_LOGIN_CLOUDFLARE_TURNSTILE_SITE_KEY() {
      return Process.default.env
        .NEXT_PUBLIC_CLOUD_LOGIN_CLOUDFLARE_TURNSTILE_SITE_KEY;
    },
    get NEXT_PUBLIC_CLOUD_URL() {
      return Process.default.env.NEXT_PUBLIC_CLOUD_URL;
    },
    get NEXT_PUBLIC_DEDICATED_SYNC_ENDPOINT() {
      return Process.default.env.NEXT_PUBLIC_DEDICATED_SYNC_ENDPOINT;
    },
    get NEXT_PUBLIC_INDIVIDUAL_APP_URL() {
      return Process.default.env.NEXT_PUBLIC_INDIVIDUAL_APP_URL;
    },
    get NEXT_PUBLIC_INDIVIDUAL_SYNC_ROLLOUT_PERCENT() {
      return Process.default.env.NEXT_PUBLIC_INDIVIDUAL_SYNC_ROLLOUT_PERCENT;
    },
    get NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME() {
      return Process.default.env.NEXT_PUBLIC_INSTANCE_BASE_HOSTNAME;
    },
    get NEXT_PUBLIC_LICENSE_FALLBACK_URL() {
      return Process.default.env.NEXT_PUBLIC_LICENSE_FALLBACK_URL;
    },
    get NEXT_PUBLIC_LICENSE_PUBLIC_KEY() {
      return Process.default.env.NEXT_PUBLIC_LICENSE_PUBLIC_KEY;
    },
    get NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY() {
      return Process.default.env.NEXT_PUBLIC_LICENSE_TOKEN_PUBLIC_KEY;
    },
    get NEXT_PUBLIC_LOCAL_HOSTNAME() {
      return Process.default.env.NEXT_PUBLIC_LOCAL_HOSTNAME;
    },
    get NEXT_PUBLIC_LOCAL_TUNNEL_BASE_URL() {
      return Process.default.env.NEXT_PUBLIC_LOCAL_TUNNEL_BASE_URL;
    },
    get NEXT_PUBLIC_MCP_CONNECT_URL() {
      return Process.default.env.NEXT_PUBLIC_MCP_CONNECT_URL;
    },
    get NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY() {
      return Process.default.env
        .NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY;
    },
    get NEXT_PUBLIC_ORG_SYNC_ROLLOUT_PERCENT() {
      return Process.default.env.NEXT_PUBLIC_ORG_SYNC_ROLLOUT_PERCENT;
    },
    get NEXT_PUBLIC_PADDLE_ADD_1GB_CLOUD_STORAGE_PRICE_ID() {
      return Process.default.env
        .NEXT_PUBLIC_PADDLE_ADD_1GB_CLOUD_STORAGE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_ADD_1GB_YEARLY_CLOUD_STORAGE_PRICE_ID() {
      return Process.default.env
        .NEXT_PUBLIC_PADDLE_ADD_1GB_YEARLY_CLOUD_STORAGE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_ADD_5GB_CLOUD_STORAGE_PRICE_ID() {
      return Process.default.env
        .NEXT_PUBLIC_PADDLE_ADD_5GB_CLOUD_STORAGE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_ADD_5GB_YEARLY_CLOUD_STORAGE_PRICE_ID() {
      return Process.default.env
        .NEXT_PUBLIC_PADDLE_ADD_5GB_YEARLY_CLOUD_STORAGE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_BULK_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_BULK_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_CLIENT_TOKEN() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    },
    get NEXT_PUBLIC_PADDLE_EXTENDED_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_EXTENDED_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_EXTENDED_UPGRADE_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_EXTENDED_UPGRADE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_PREMIUM_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_PREMIUM_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_STANDARD_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_STANDARD_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_STANDARD_UPGRADE_PRICE_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_STANDARD_UPGRADE_PRICE_ID;
    },
    get NEXT_PUBLIC_PADDLE_VENDOR_ID() {
      return Process.default.env.NEXT_PUBLIC_PADDLE_VENDOR_ID;
    },
    get NEXT_PUBLIC_TRACKING_API_URL() {
      return Process.default.env.NEXT_PUBLIC_TRACKING_API_URL;
    },
    get NODE_ENV() {
      return "production";
    },
  },
};
const SharedEnvironment = options.exports;
const SharedEnvironmentApi = {
  ...options.exports,
  default: SharedEnvironment,
};
export { SharedEnvironmentApi };
export { SharedEnvironment as default };
