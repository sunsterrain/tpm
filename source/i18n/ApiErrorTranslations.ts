import type { I18n } from "@lingui/core";
import type { Message } from "../shared/types";
const errorMessages = new Map([
  [
    "Please enter a valid email.",
    {
      id: "fwrPh4" /* Please enter a valid email. */,
    },
  ],
  [
    "Invalid or expired code.",
    {
      id: "IPFW7P" /* Invalid or expired code. */,
    },
  ],
  [
    "Your account has been suspended. Please contact support@typingmind.com for more information.",
    {
      id: "aXte4T" /* Your account has been suspended. Please contact support@typingmind.com for more informatio... */,
    },
  ],
  [
    "User not found.",
    {
      id: "siJgSI" /* User not found. */,
    },
  ],
  [
    "Passkey not found.",
    {
      id: "ye3znC" /* Passkey not found. */,
    },
  ],
  [
    "Failed to verify passkey.",
    {
      id: "bXoAqt" /* Failed to verify passkey. */,
    },
  ],
  [
    "Failed to verify passkey. Please try other login options.",
    {
      id: "A8dQH4" /* Failed to verify passkey. Please try other login options. */,
    },
  ],
  [
    "This action is only available for individual Cloud Sync accounts.",
    {
      id: "LzRD-5" /* This action is only available for individual Cloud Sync accounts. */,
    },
  ],
  [
    "Please log in to your Cloud Sync account and try again.",
    {
      id: "z2Td8O" /* Please log in to your Cloud Sync account and try again. */,
    },
  ],
  [
    "Something went wrong. Please try again.",
    {
      id: "fWsBTs" /* Something went wrong. Please try again. */,
    },
  ],
  [
    "Failed to create passkey. Please try again.",
    {
      id: "2up-Ue" /* Failed to create passkey. Please try again. */,
    },
  ],
  [
    "Passkey already registered with this device.",
    {
      id: "ec-RyP" /* Passkey already registered with this device. */,
    },
  ],
  [
    "Failed to verify passkey registration.",
    {
      id: "Qgt0fh" /* Failed to verify passkey registration. */,
    },
  ],
  [
    "Invalid API key or the API key has been revoked.",
    {
      id: "HH6beI" /* Invalid API key or the API key has been revoked. */,
    },
  ],
  [
    "AI agent not found.",
    {
      id: "XyANfh" /* AI agent not found. */,
    },
  ],
  [
    "Please select a .zip file.",
    {
      id: "OueBfL" /* Please select a .zip file. */,
    },
  ],
  [
    "The zip file appears to be empty.",
    {
      id: "vCO8kJ" /* The zip file appears to be empty. */,
    },
  ],
  [
    "Please select a SKILL.md file.",
    {
      id: "rAq2My" /* Please select a SKILL.md file. */,
    },
  ],
  [
    "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    {
      id: "Vfok9U" /* No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file. */,
    },
  ],
  [
    'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    {
      id: "_cN4iG" /* No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "... */,
    },
  ],
  [
    "URL is required.",
    {
      id: "ExR0Fr" /* URL is required. */,
    },
  ],
  [
    "URL must start with http:// or https://",
    {
      id: "3VnYUR" /* URL must start with http:// or https:// */,
    },
  ],
  [
    "Method must be one of GET, POST, PUT, DELETE.",
    {
      id: "4V2kWZ" /* Method must be one of GET, POST, PUT, DELETE. */,
    },
  ],
  [
    "OpenAI Function Spec is required.",
    {
      id: "4cpPCu" /* OpenAI Function Spec is required. */,
    },
  ],
  [
    'OpenAI Function Spec must have a "name" property.',
    {
      id: "LWocrQ" /* OpenAI Function Spec must have a "name" property. */,
    },
  ],
  [
    'OpenAI Function Spec must have a "description" property.',
    {
      id: "_xxPLj" /* OpenAI Function Spec must have a "description" property. */,
    },
  ],
  [
    "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
    {
      id: "xJggb1" /* Variable names in the OpenAI Function Spec must consist of only letters and numbers, witho... */,
    },
  ],
  [
    "Code implementation is required.",
    {
      id: "sVBJ9u" /* Code implementation is required. */,
    },
  ],
  [
    "MCP server configuration is required.",
    {
      id: "4u7GWO" /* MCP server configuration is required. */,
    },
  ],
  [
    "Invalid User Settings: JSON string must be an array",
    {
      id: "bn6wUg" /* Invalid User Settings: JSON string must be an array */,
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
    {
      id: "K3R0HV" /* Invalid User Settings: One of the setting's "name" parameter does not exists or is not a s... */,
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
    {
      id: "DhpJA_" /* Invalid User Settings: One of the setting's "label" parameter does not exists or is not a... */,
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
    {
      id: "XXmo3I" /* Invalid User Settings: One of the setting's "type" parameter does not exists or is not a s... */,
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
    {
      id: "SpJgYH" /* Invalid User Settings: One of the setting's "type" parameter is not valid. It must be "tex... */,
    },
  ],
  [
    "`description` is required (1-1024 chars, what + when to use).",
    {
      id: "bcO_d2" /* `description` is required (1-1024 chars, what + when to use). */,
    },
  ],
  [
    "networkAccess must be a boolean.",
    {
      id: "kS5jaa" /* networkAccess must be a boolean. */,
    },
  ],
  [
    "License key not found for the given Paddle Transaction ID. Please contact support if you have just made the purchase.",
    {
      id: "dhBLT-" /* License key not found for the given Paddle Transaction ID. Please contact support if you h... */,
    },
  ],
  [
    "This license key is already on the Premium plan. Refresh the app to see it.",
    {
      id: "CNB_Mb" /* This license key is already on the Premium plan. Refresh the app to see it. */,
    },
  ],
  [
    "This license key cannot be upgraded.",
    {
      id: "jh2bS2" /* This license key cannot be upgraded. */,
    },
  ],
  [
    "Invalid request.",
    {
      id: "lOyHVQ" /* Invalid request. */,
    },
  ],
  [
    "No Paddle customer found for this account.",
    {
      id: "9bXlB4" /* No Paddle customer found for this account. */,
    },
  ],
  [
    "Too many requests. Please try again later.",
    {
      id: "M68C8m" /* Too many requests. Please try again later. */,
    },
  ],
  [
    "Failed to create portal session.",
    {
      id: "xcppnS" /* Failed to create portal session. */,
    },
  ],
  [
    "Subscription not found.",
    {
      id: "uo7UmH" /* Subscription not found. */,
    },
  ],
  [
    "Invalid plan.",
    {
      id: "96cp3G" /* Invalid plan. */,
    },
  ],
  [
    "Invalid plan selected.",
    {
      id: "lKsvVE" /* Invalid plan selected. */,
    },
  ],
  [
    "Too many requests. Please try again in a moment.",
    {
      id: "ZSYZCQ" /* Too many requests. Please try again in a moment. */,
    },
  ],
  [
    "You must be signed in.",
    {
      id: "R442or" /* You must be signed in. */,
    },
  ],
  [
    "The request is too large.",
    {
      id: "KuZJCM" /* The request is too large. */,
    },
  ],
  [
    "Failed to subscribe to the newsletter. Please try again.",
    {
      id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
    },
  ],
  [
    "Please enter a valid email address.",
    {
      id: "Wq6Wcm" /* Please enter a valid email address. */,
    },
  ],
  [
    "Verification is temporarily unavailable. Please try again later.",
    {
      id: "jzSaYE" /* Verification is temporarily unavailable. Please try again later. */,
    },
  ],
  [
    "Please complete the verification and submit again.",
    {
      id: "uqztqT" /* Please complete the verification and submit again. */,
    },
  ],
  [
    "Please complete the verification and try again.",
    {
      id: "r06yiz" /* Please complete the verification and try again. */,
    },
  ],
  [
    "Please refresh this page and try again.",
    {
      id: "mF45Co" /* Please refresh this page and try again. */,
    },
  ],
  [
    "Missing or invalid license key",
    {
      id: "_6eLT9" /* Missing or invalid license key */,
    },
  ],
  [
    "This license key was replaced. Check your email for the new one.",
    {
      id: "3mLs3t" /* This license key was replaced. Check your email for the new one. */,
    },
  ],
  [
    "License not found.",
    {
      id: "0UL_jG" /* License not found. */,
    },
  ],
  [
    "This key was already replaced. Check your email for the new one.",
    {
      id: "Fl4yTw" /* This key was already replaced. Check your email for the new one. */,
    },
  ],
  [
    "You can replace this key 3 times a day. Try again tomorrow.",
    {
      id: "L5mUbU" /* You can replace this key 3 times a day. Try again tomorrow. */,
    },
  ],
  [
    "This key can't be replaced here. Contact support@typingmind.com to replace it.",
    {
      id: "cctYSy" /* This key can't be replaced here. Contact support@typingmind.com to replace it. */,
    },
  ],
  [
    "This license key has been revoked.",
    {
      id: "djkjkK" /* This license key has been revoked. */,
    },
  ],
  [
    "Too many devices activated with this license key. Please try again later.",
    {
      id: "71WaD8" /* Too many devices activated with this license key. Please try again later. */,
    },
  ],
  [
    "This license key has been unlinked from this device. Please try enter the license key again.",
    {
      id: "iaiPHB" /* This license key has been unlinked from this device. Please try enter the license key agai... */,
    },
  ],
  [
    "This license's key was replaced. Reload the page and try again.",
    {
      id: "prn1WD" /* This license's key was replaced. Reload the page and try again. */,
    },
  ],
  [
    "Couldn't send the email. Try again.",
    {
      id: "6NHgV0" /* Couldn't send the email. Try again. */,
    },
  ],
  [
    "Couldn't send the code. Try again.",
    {
      id: "KjwNjR" /* Couldn't send the code. Try again. */,
    },
  ],
  [
    "Enter a valid email.",
    {
      id: "sez-uv" /* Enter a valid email. */,
    },
  ],
  [
    "This license already belongs to that email.",
    {
      id: "5nQEXZ" /* This license already belongs to that email. */,
    },
  ],
  [
    "Request a new code.",
    {
      id: "re2DcH" /* Request a new code. */,
    },
  ],
  [
    "Invoice not found.",
    {
      id: "odzFca" /* Invoice not found. */,
    },
  ],
  [
    "This license was moved to another email. Its owner can get the key from the License Manager.",
    {
      id: "UW81Jl" /* This license was moved to another email. Its owner can get the key from the License Manage... */,
    },
  ],
  [
    "This invoice was paid from another account. Contact support@typingmind.com for a copy.",
    {
      id: "ScJTjj" /* This invoice was paid from another account. Contact support@typingmind.com for a copy. */,
    },
  ],
  [
    "Couldn't get this invoice. Contact support@typingmind.com.",
    {
      id: "Wmo6db" /* Couldn't get this invoice. Contact support@typingmind.com. */,
    },
  ],
  [
    "Enter a valid referral code.",
    {
      id: "ZUshoy" /* Enter a valid referral code. */,
    },
  ],
  [
    "That referral code isn't valid.",
    {
      id: "72r3Mu" /* That referral code isn't valid. */,
    },
  ],
  [
    "You can't use your own referral code.",
    {
      id: "2tFnL6" /* You can't use your own referral code. */,
    },
  ],
  [
    "The 30-day referral bonus claim window has expired.",
    {
      id: "r70p1J" /* The 30-day referral bonus claim window has expired. */,
    },
  ],
  [
    "A referral bonus has already been claimed for this license.",
    {
      id: "A5JQjN" /* A referral bonus has already been claimed for this license. */,
    },
  ],
  [
    "This referrer has reached the referral bonus limit.",
    {
      id: "R9An7j" /* This referrer has reached the referral bonus limit. */,
    },
  ],
  [
    "This license is already on Premium.",
    {
      id: "MTDZEi" /* This license is already on Premium. */,
    },
  ],
  [
    "This license can't be upgraded.",
    {
      id: "eYaMNn" /* This license can't be upgraded. */,
    },
  ],
  [
    "Too many emails were sent to this address recently. Try again later.",
    {
      id: "6iHc6w" /* Too many emails were sent to this address recently. Try again later. */,
    },
  ],
  [
    "License Key not found. Please check your input and try again.",
    {
      id: "xeQrDD" /* License Key not found. Please check your input and try again. */,
    },
  ],
  [
    "This subscription change would charge less than the minimum payment amount for today. Please increase your update (for example, add more seats or add-ons, or choose a larger plan change) and try again.",
    {
      id: "KenTIQ" /* This subscription change would charge less than the minimum payment amount for today. Plea... */,
    },
  ],
  [
    'You already have an active Cloud subscription. Please use the "Update plan" button on your existing subscription instead of purchasing a new one.',
    {
      id: "bC3_Nb" /* You already have an active Cloud subscription. Please use the "Update plan" button on your... */,
    },
  ],
  [
    "Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup first.",
    {
      id: "WR9573" /* Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup firs... */,
    },
  ],
  [
    "Could not read the file.",
    {
      id: "FEDctt" /* Could not read the file. */,
    },
  ],
  [
    "Storage quota exceeded. Please free up some space.",
    {
      id: "XnZzkT" /* Storage quota exceeded. Please free up some space. */,
    },
  ],
  [
    "Cloud Sync account not found. Please log in and try again.",
    {
      id: "_U_4zq" /* Cloud Sync account not found. Please log in and try again. */,
    },
  ],
  [
    "Network error. Please check your internet connection and try again.",
    {
      id: "C_YBWE" /* Network error. Please check your internet connection and try again. */,
    },
  ],
  [
    "You are uploading too many files too quickly. Please wait a bit and try again later.",
    {
      id: "1McOvl" /* You are uploading too many files too quickly. Please wait a bit and try again later. */,
    },
  ],
  [
    "You have reached your storage limit. Please upgrade your cloud sync plan or delete some files before uploading more.",
    {
      id: "tDtwvh" /* You have reached your storage limit. Please upgrade your cloud sync plan or delete some fi... */,
    },
  ],
  [
    "Too many files were deleted and uploaded again in the last 31 days. Uploads will resume as those deleted files expire.",
    {
      id: "Dgiu4r" /* Too many files were deleted and uploaded again in the last 31 days. Uploads will resume as... */,
    },
  ],
  [
    "Unauthorized or your session has expired, please refresh the page and try again.",
    {
      id: "xRrOHo" /* Unauthorized or your session has expired, please refresh the page and try again. */,
    },
  ],
  [
    "Your session has been expired, please refresh the page and try again.",
    {
      id: "HD0Ij4" /* Your session has been expired, please refresh the page and try again. */,
    },
  ],
  [
    "Upload failed",
    {
      id: "b3Thhd" /* Upload failed */,
    },
  ],
  [
    "File size exceeds the maximum limit",
    {
      id: "J9sHGf" /* File size exceeds the maximum limit */,
    },
  ],
  [
    "Server configuration error: Invalid AWS credentials",
    {
      id: "peLi3K" /* Server configuration error: Invalid AWS credentials */,
    },
  ],
  [
    "Server configuration error: Invalid AWS signature",
    {
      id: "KyzRqW" /* Server configuration error: Invalid AWS signature */,
    },
  ],
  [
    "Access denied to upload location",
    {
      id: "0FTIeF" /* Access denied to upload location */,
    },
  ],
  [
    "Invalid file or upload parameters",
    {
      id: "ia30BI" /* Invalid file or upload parameters */,
    },
  ],
  [
    "Server configuration error: S3 bucket not found",
    {
      id: "5syb_5" /* Server configuration error: S3 bucket not found */,
    },
  ],
  [
    "Network error during upload",
    {
      id: "Um8LKk" /* Network error during upload */,
    },
  ],
  [
    "Upload aborted",
    {
      id: "qyFLzy" /* Upload aborted */,
    },
  ],
  [
    "You have reached your upload limit. Please try again later.",
    {
      id: "dBU1zF" /* You have reached your upload limit. Please try again later. */,
    },
  ],
  [
    "Blob storage is not configured for this instance.",
    {
      id: "jkaJgR" /* Blob storage is not configured for this instance. */,
    },
  ],
  [
    "Public files must be PNG, JPEG, GIF, WebP, BMP, ICO, AVIF or HEIC/HEIF images of 10 MB or less.",
    {
      id: "gQkcf4" /* Public files must be PNG, JPEG, GIF, WebP, BMP, ICO, AVIF or HEIC/HEIF images of 10 MB or... */,
    },
  ],
  [
    "The uploaded file is too big. Please upload a smaller file.",
    {
      id: "VqAyQC" /* The uploaded file is too big. Please upload a smaller file. */,
    },
  ],
]);

const items = [
  {
    pattern: /^Create a TypingMind Cloud account with (.+) first, then claim the bonus\.$/,
    translate: ({ i18n, values: [email] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "dEHMpH" /* Create a TypingMind Cloud account with {email} first, then claim the bonus. */,
        values: {
          email,
        },
      }),
  },
  {
    pattern: /^Too many attempts\. Try again in (\d+) minutes?\.$/,
    translate: ({ i18n, values: [minutes] }: { i18n: I18n; values: string[] }) =>
      Number(minutes) === 1
        ? i18n._({
            id: "cnkJvp" /* Too many attempts. Try again in 1 minute. */,
          })
        : i18n._({
            id: "-nfzWv" /* Too many attempts. Try again in {minutes} minutes. */,
            values: {
              minutes,
            },
          }),
  },
  {
    pattern: /^The uploaded file is too big, max file size is (.+)\.$/,
    translate: ({ i18n, values: [maxFileSize] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "0O-08f" /* The uploaded file is too big, max file size is {maxFileSize}. */,
        values: {
          maxFileSize,
        },
      }),
  },
  {
    pattern: /^Failed to get pre-signed URL \(Status: (\d+)\)$/,
    translate: ({ i18n, values: [status] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "Hl9ufY" /* Failed to get pre-signed URL (Status: {status}) */,
        values: {
          status,
        },
      }),
  },
  {
    pattern: /^Upload failed \((\d+)\): (.*)$/s,
    translate: ({ i18n, values: [status, details] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "iTp2Aw" /* Upload failed ({status}): {details} */,
        values: {
          status,
          details,
        },
      }),
  },
  {
    pattern: /^Upload failed: ([^\s]+) - (.*)$/s,
    translate: ({ i18n, values: [code, details] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "qm_OaW" /* Upload failed: {code} - {details} */,
        values: {
          code,
          details,
        },
      }),
  },
  {
    pattern: /^Could not read the file: (.+)$/,
    translate: ({ i18n, values: [fileName] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "D26ZGh" /* Could not read the file: {fileName} */,
        values: {
          fileName,
        },
      }),
  },
  {
    pattern: /^File "(.+)" is empty \(zero bytes\)\. Please select a valid file\.$/,
    translate: ({ i18n, values: [fileName] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "-E5a9P" /* File "{fileName}" is empty (zero bytes). Please select a valid file. */,
        values: {
          fileName,
        },
      }),
  },
  {
    pattern:
      /^Skill has more than (\d+) resource files\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "4eDmYx" /* Skill has more than {maxFiles} resource files. Trim the bundle or split it into multiple s... */,
        values: {
          maxFiles,
        },
      }),
  },
  {
    pattern:
      /^Resource "([^"]+)" in skill "([^"]+)" is (\d+) bytes — the per-file limit is (\d+)\.$/,
    translate: ({
      i18n,
      values: [fileName, skillName, fileSize, maxSize],
    }: {
      i18n: I18n;
      values: string[];
    }) =>
      i18n._({
        id: "HUc4CH" /* Resource "{fileName}" in skill "{skillName}" is {fileSize} bytes — the per-file limit is {... */,
        values: {
          fileName,
          skillName,
          fileSize,
          maxSize,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [skillName, maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "zNn4-z" /* Skill "{skillName}" exceeds the {maxSize}-byte total resource limit. Trim the bundle or sp... */,
        values: {
          skillName,
          maxSize,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [skillName, maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "-zXUE-" /* Skill "{skillName}" has more than {maxFiles} resource files. Trim the bundle and try again... */,
        values: {
          skillName,
          maxFiles,
        },
      }),
  },
  {
    pattern: /^The \.zip has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "5LgxYK" /* The .zip has more than {maxFiles} resource files. Trim the bundle and try again. */,
        values: {
          maxFiles,
        },
      }),
  },
  {
    pattern: /^Resource "([^"]+)" is (\d+) bytes — the per-file limit is (\d+)\.$/,
    translate: ({ i18n, values: [fileName, fileSize, maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "oO-xZO" /* Resource "{fileName}" is {fileSize} bytes — the per-file limit is {maxSize}. */,
        values: {
          fileName,
          fileSize,
          maxSize,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [skillName, maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "31PR1t" /* Skill "{skillName}" exceeds the {maxSize}-byte total resource limit. Trim the bundle and t... */,
        values: {
          skillName,
          maxSize,
        },
      }),
  },
  {
    pattern:
      /^The \.zip exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "Yf_d0A" /* The .zip exceeds the {maxSize}-byte total resource limit. Trim the bundle and try again. */,
        values: {
          maxSize,
        },
      }),
  },
  {
    pattern: /^Missing SKILL\.md at "(.+)"\.$/,
    translate: ({ i18n, values: [skillPath] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "ZVIpoR" /* Missing SKILL.md at "{skillPath}". */,
        values: {
          skillPath,
        },
      }),
  },
  {
    pattern: /^Could not open the zip file: (.*)$/s,
    translate: ({ i18n, values: [reason] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "23zGo0" /* Could not open the zip file: {reason} */,
        values: {
          reason,
        },
      }),
  },
  {
    pattern: /^SKILL\.md is invalid: (.*)$/s,
    translate: ({ i18n, values: [message] }: { i18n: I18n; values: string[] }) => {
      const translatedDetails = handleI18nMessage({
        i18n,
        message,
      });
      return i18n._({
        id: "IFZmeV" /* SKILL.md is invalid: {translatedDetails} */,
        values: {
          translatedDetails,
        },
      });
    },
  },
  {
    pattern: /^Function name: (.+) is not defined in your code\. Please check your code\.$/,
    translate: ({ i18n, values: [functionName] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "iS-zlW" /* Function name: {functionName} is not defined in your code. Please check your code. */,
        values: {
          functionName,
        },
      }),
  },
  {
    pattern: /^Invalid HTTP Action: (.*)$/s,
    translate: ({ i18n, values: [message] }: { i18n: I18n; values: string[] }) => {
      const translatedReason = handleI18nMessage({
        i18n,
        message,
      });
      return i18n._({
        id: "1hDZI2" /* Invalid HTTP Action: {translatedReason} */,
        values: {
          translatedReason,
        },
      });
    },
  },
  {
    pattern: /^Post-processing error: (.*)$/s,
    translate: ({ i18n, values: [reason] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "Bh6s7t" /* Post-processing error: {reason} */,
        values: {
          reason,
        },
      }),
  },
  {
    pattern: /^Unsupported transform engine: (.*)$/,
    translate: ({ i18n, values: [engine] }: { i18n: I18n; values: string[] }) =>
      i18n._({
        id: "kWwe5d" /* Unsupported transform engine: {engine} */,
        values: {
          engine,
        },
      }),
  },
];

export function handleI18nMessage({ i18n, message }: { i18n: I18n; message: string }): string {
  if (typeof message != "string") return message;
  const errorMessage = errorMessages.get(message);
  if (errorMessage) return i18n._(errorMessage);
  for (const { pattern, translate } of items) {
    const match = message.match(pattern);
    if (match)
      return translate({
        i18n,
        values: match.slice(1),
      });
  }
  return message;
}
