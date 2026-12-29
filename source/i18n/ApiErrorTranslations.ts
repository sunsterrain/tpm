import type { I18n } from "@lingui/core";
import type { Message } from "../shared/types";
const errorMessages = new Map([
  [
    "Please enter a valid email.",
    {
      id: "Please enter a valid email.",
    },
  ],
  [
    "Invalid or expired code.",
    {
      id: "Invalid or expired code.",
    },
  ],
  [
    "Your account has been suspended. Please contact support@typingmind.com for more information.",
    {
      id: "Your account has been suspended. Please contact support@typingmind.com for more information.",
    },
  ],
  [
    "User not found.",
    {
      id: "User not found.",
    },
  ],
  [
    "Passkey not found.",
    {
      id: "Passkey not found.",
    },
  ],
  [
    "Failed to verify passkey.",
    {
      id: "Failed to verify passkey.",
    },
  ],
  [
    "Failed to verify passkey. Please try other login options.",
    {
      id: "Failed to verify passkey. Please try other login options.",
    },
  ],
  [
    "This action is only available for individual Cloud Sync accounts.",
    {
      id: "This action is only available for individual Cloud Sync accounts.",
    },
  ],
  [
    "Please log in to your Cloud Sync account and try again.",
    {
      id: "Please log in to your Cloud Sync account and try again.",
    },
  ],
  [
    "Something went wrong. Please try again.",
    {
      id: "Something went wrong. Please try again.",
    },
  ],
  [
    "Failed to create passkey. Please try again.",
    {
      id: "Failed to create passkey. Please try again.",
    },
  ],
  [
    "Passkey already registered with this device.",
    {
      id: "Passkey already registered with this device.",
    },
  ],
  [
    "Failed to verify passkey registration.",
    {
      id: "Failed to verify passkey registration.",
    },
  ],
  [
    "Invalid API key or the API key has been revoked.",
    {
      id: "Invalid API key or the API key has been revoked.",
    },
  ],
  [
    "AI agent not found.",
    {
      id: "AI agent not found.",
    },
  ],
  [
    "Please select a .zip file.",
    {
      id: "Please select a .zip file.",
    },
  ],
  [
    "The zip file appears to be empty.",
    {
      id: "The zip file appears to be empty.",
    },
  ],
  [
    "Please select a SKILL.md file.",
    {
      id: "Please select a SKILL.md file.",
    },
  ],
  [
    "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    {
      id: "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    },
  ],
  [
    'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    {
      id: 'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    },
  ],
  [
    "URL is required.",
    {
      id: "URL is required.",
    },
  ],
  [
    "URL must start with http:// or https://",
    {
      id: "URL must start with http:// or https://",
    },
  ],
  [
    "Method must be one of GET, POST, PUT, DELETE.",
    {
      id: "Method must be one of GET, POST, PUT, DELETE.",
    },
  ],
  [
    "OpenAI Function Spec is required.",
    {
      id: "OpenAI Function Spec is required.",
    },
  ],
  [
    'OpenAI Function Spec must have a "name" property.',
    {
      id: 'OpenAI Function Spec must have a "name" property.',
    },
  ],
  [
    'OpenAI Function Spec must have a "description" property.',
    {
      id: 'OpenAI Function Spec must have a "description" property.',
    },
  ],
  [
    "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
    {
      id: "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
    },
  ],
  [
    "Code implementation is required.",
    {
      id: "Code implementation is required.",
    },
  ],
  [
    "MCP server configuration is required.",
    {
      id: "MCP server configuration is required.",
    },
  ],
  [
    "Invalid User Settings: JSON string must be an array",
    {
      id: "Invalid User Settings: JSON string must be an array",
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
    {
      id: 'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
    {
      id: 'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
    {
      id: 'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
    {
      id: 'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
    },
  ],
  [
    "`description` is required (1-1024 chars, what + when to use).",
    {
      id: "`description` is required (1-1024 chars, what + when to use).",
    },
  ],
  [
    "networkAccess must be a boolean.",
    {
      id: "networkAccess must be a boolean.",
    },
  ],
  [
    "License key not found for the given Paddle Transaction ID. Please contact support if you have just made the purchase.",
    {
      id: "License key not found for the given Paddle Transaction ID. Please contact support if you have just made the purchase.",
    },
  ],
  [
    "This license key is already on the Premium plan. Refresh the app to see it.",
    {
      id: "This license key is already on the Premium plan. Refresh the app to see it.",
    },
  ],
  [
    "This license key cannot be upgraded.",
    {
      id: "This license key cannot be upgraded.",
    },
  ],
  [
    "Invalid request.",
    {
      id: "Invalid request.",
    },
  ],
  [
    "No Paddle customer found for this account.",
    {
      id: "No Paddle customer found for this account.",
    },
  ],
  [
    "Too many requests. Please try again later.",
    {
      id: "Too many requests. Please try again later.",
    },
  ],
  [
    "Failed to create portal session.",
    {
      id: "Failed to create portal session.",
    },
  ],
  [
    "Subscription not found.",
    {
      id: "Subscription not found.",
    },
  ],
  [
    "Invalid plan.",
    {
      id: "Invalid plan.",
    },
  ],
  [
    "Invalid plan selected.",
    {
      id: "Invalid plan selected.",
    },
  ],
  [
    "Too many requests. Please try again in a moment.",
    {
      id: "Too many requests. Please try again in a moment.",
    },
  ],
  [
    "You must be signed in.",
    {
      id: "You must be signed in.",
    },
  ],
  [
    "The request is too large.",
    {
      id: "The request is too large.",
    },
  ],
  [
    "Failed to subscribe to the newsletter. Please try again.",
    {
      id: "Failed to subscribe to the newsletter. Please try again.",
    },
  ],
  [
    "Please enter a valid email address.",
    {
      id: "Please enter a valid email address.",
    },
  ],
  [
    "Verification is temporarily unavailable. Please try again later.",
    {
      id: "Verification is temporarily unavailable. Please try again later.",
    },
  ],
  [
    "Please complete the verification and submit again.",
    {
      id: "Please complete the verification and submit again.",
    },
  ],
  [
    "Please complete the verification and try again.",
    {
      id: "Please complete the verification and try again.",
    },
  ],
  [
    "Please refresh this page and try again.",
    {
      id: "Please refresh this page and try again.",
    },
  ],
  [
    "Missing or invalid license key",
    {
      id: "Missing or invalid license key",
    },
  ],
  [
    "This license key was replaced. Check your email for the new one.",
    {
      id: "This license key was replaced. Check your email for the new one.",
    },
  ],
  [
    "License not found.",
    {
      id: "License not found.",
    },
  ],
  [
    "This key was already replaced. Check your email for the new one.",
    {
      id: "This key was already replaced. Check your email for the new one.",
    },
  ],
  [
    "You can replace this key 3 times a day. Try again tomorrow.",
    {
      id: "You can replace this key 3 times a day. Try again tomorrow.",
    },
  ],
  [
    "This key can't be replaced here. Contact support@typingmind.com to replace it.",
    {
      id: "This key can't be replaced here. Contact support@typingmind.com to replace it.",
    },
  ],
  [
    "This license key has been revoked.",
    {
      id: "This license key has been revoked.",
    },
  ],
  [
    "Too many devices activated with this license key. Please try again later.",
    {
      id: "Too many devices activated with this license key. Please try again later.",
    },
  ],
  [
    "This license key has been unlinked from this device. Please try enter the license key again.",
    {
      id: "This license key has been unlinked from this device. Please try enter the license key again.",
    },
  ],
  [
    "This license's key was replaced. Reload the page and try again.",
    {
      id: "This license's key was replaced. Reload the page and try again.",
    },
  ],
  [
    "Couldn't send the email. Try again.",
    {
      id: "Couldn't send the email. Try again.",
    },
  ],
  [
    "Couldn't send the code. Try again.",
    {
      id: "Couldn't send the code. Try again.",
    },
  ],
  [
    "Enter a valid email.",
    {
      id: "Enter a valid email.",
    },
  ],
  [
    "This license already belongs to that email.",
    {
      id: "This license already belongs to that email.",
    },
  ],
  [
    "Request a new code.",
    {
      id: "Request a new code.",
    },
  ],
  [
    "Invoice not found.",
    {
      id: "Invoice not found.",
    },
  ],
  [
    "This license was moved to another email. Its owner can get the key from the License Manager.",
    {
      id: "This license was moved to another email. Its owner can get the key from the License Manager.",
    },
  ],
  [
    "This invoice was paid from another account. Contact support@typingmind.com for a copy.",
    {
      id: "This invoice was paid from another account. Contact support@typingmind.com for a copy.",
    },
  ],
  [
    "Couldn't get this invoice. Contact support@typingmind.com.",
    {
      id: "Couldn't get this invoice. Contact support@typingmind.com.",
    },
  ],
  [
    "Enter a valid referral code.",
    {
      id: "Enter a valid referral code.",
    },
  ],
  [
    "That referral code isn't valid.",
    {
      id: "That referral code isn't valid.",
    },
  ],
  [
    "You can't use your own referral code.",
    {
      id: "You can't use your own referral code.",
    },
  ],
  [
    "The 30-day referral bonus claim window has expired.",
    {
      id: "The 30-day referral bonus claim window has expired.",
    },
  ],
  [
    "A referral bonus has already been claimed for this license.",
    {
      id: "A referral bonus has already been claimed for this license.",
    },
  ],
  [
    "This referrer has reached the referral bonus limit.",
    {
      id: "This referrer has reached the referral bonus limit.",
    },
  ],
  [
    "This license is already on Premium.",
    {
      id: "This license is already on Premium.",
    },
  ],
  [
    "This license can't be upgraded.",
    {
      id: "This license can't be upgraded.",
    },
  ],
  [
    "Too many emails were sent to this address recently. Try again later.",
    {
      id: "Too many emails were sent to this address recently. Try again later.",
    },
  ],
  [
    "License Key not found. Please check your input and try again.",
    {
      id: "License Key not found. Please check your input and try again.",
    },
  ],
  [
    "This subscription change would charge less than the minimum payment amount for today. Please increase your update (for example, add more seats or add-ons, or choose a larger plan change) and try again.",
    {
      id: "This subscription change would charge less than the minimum payment amount for today. Please increase your update (for example, add more seats or add-ons, or choose a larger plan change) and try again.",
    },
  ],
  [
    'You already have an active Cloud subscription. Please use the "Update plan" button on your existing subscription instead of purchasing a new one.',
    {
      id: 'You already have an active Cloud subscription. Please use the "Update plan" button on your existing subscription instead of purchasing a new one.',
    },
  ],
  [
    "Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup first.",
    {
      id: "Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup first.",
    },
  ],
  [
    "Could not read the file.",
    {
      id: "Could not read the file.",
    },
  ],
  [
    "Storage quota exceeded. Please free up some space.",
    {
      id: "Storage quota exceeded. Please free up some space.",
    },
  ],
  [
    "Cloud Sync account not found. Please log in and try again.",
    {
      id: "Cloud Sync account not found. Please log in and try again.",
    },
  ],
  [
    "Network error. Please check your internet connection and try again.",
    {
      id: "Network error. Please check your internet connection and try again.",
    },
  ],
  [
    "You are uploading too many files too quickly. Please wait a bit and try again later.",
    {
      id: "You are uploading too many files too quickly. Please wait a bit and try again later.",
    },
  ],
  [
    "You have reached your storage limit. Please upgrade your cloud sync plan or delete some files before uploading more.",
    {
      id: "You have reached your storage limit. Please upgrade your cloud sync plan or delete some files before uploading more.",
    },
  ],
  [
    "Too many files were deleted and uploaded again in the last 31 days. Uploads will resume as those deleted files expire.",
    {
      id: "Too many files were deleted and uploaded again in the last 31 days. Uploads will resume as those deleted files expire.",
    },
  ],
  [
    "Unauthorized or your session has expired, please refresh the page and try again.",
    {
      id: "Unauthorized or your session has expired, please refresh the page and try again.",
    },
  ],
  [
    "Your session has been expired, please refresh the page and try again.",
    {
      id: "Your session has been expired, please refresh the page and try again.",
    },
  ],
  [
    "Upload failed",
    {
      id: "Upload failed",
    },
  ],
  [
    "File size exceeds the maximum limit",
    {
      id: "File size exceeds the maximum limit",
    },
  ],
  [
    "Server configuration error: Invalid AWS credentials",
    {
      id: "Server configuration error: Invalid AWS credentials",
    },
  ],
  [
    "Server configuration error: Invalid AWS signature",
    {
      id: "Server configuration error: Invalid AWS signature",
    },
  ],
  [
    "Access denied to upload location",
    {
      id: "Access denied to upload location",
    },
  ],
  [
    "Invalid file or upload parameters",
    {
      id: "Invalid file or upload parameters",
    },
  ],
  [
    "Server configuration error: S3 bucket not found",
    {
      id: "Server configuration error: S3 bucket not found",
    },
  ],
  [
    "Network error during upload",
    {
      id: "Network error during upload",
    },
  ],
  [
    "Upload aborted",
    {
      id: "Upload aborted",
    },
  ],
  [
    "You have reached your upload limit. Please try again later.",
    {
      id: "You have reached your upload limit. Please try again later.",
    },
  ],
  [
    "Blob storage is not configured for this instance.",
    {
      id: "Blob storage is not configured for this instance.",
    },
  ],
  [
    "Public files must be PNG, JPEG, GIF, WebP, BMP, ICO, AVIF or HEIC/HEIF images of 10 MB or less.",
    {
      id: "Public files must be PNG, JPEG, GIF, WebP, BMP, ICO, AVIF or HEIC/HEIF images of 10 MB or less.",
    },
  ],
  [
    "The uploaded file is too big. Please upload a smaller file.",
    {
      id: "The uploaded file is too big. Please upload a smaller file.",
    },
  ],
]);

const items = [
  {
    pattern: /^Create a TypingMind Cloud account with (.+) first, then claim the bonus\.$/,
    translate: ({ i18n, values: [email] }: { i18n: I18n; values: string[] }) =>
      i18n._("Create a TypingMind Cloud account with {email} first, then claim the bonus.", {
        email,
      }),
  },
  {
    pattern: /^Too many attempts\. Try again in (\d+) minutes?\.$/,
    translate: ({ i18n, values: [minutes] }: { i18n: I18n; values: string[] }) =>
      Number(minutes) === 1
        ? i18n._("Too many attempts. Try again in 1 minute.")
        : i18n._("Too many attempts. Try again in {minutes} minutes.", {
            minutes,
          }),
  },
  {
    pattern: /^The uploaded file is too big, max file size is (.+)\.$/,
    translate: ({ i18n, values: [maxFileSize] }: { i18n: I18n; values: string[] }) =>
      i18n._("The uploaded file is too big, max file size is {maxFileSize}.", {
        maxFileSize,
      }),
  },
  {
    pattern: /^Failed to get pre-signed URL \(Status: (\d+)\)$/,
    translate: ({ i18n, values: [status] }: { i18n: I18n; values: string[] }) =>
      i18n._("Failed to get pre-signed URL (Status: {status})", {
        status,
      }),
  },
  {
    pattern: /^Upload failed \((\d+)\): (.*)$/s,
    translate: ({ i18n, values: [status, details] }: { i18n: I18n; values: string[] }) =>
      i18n._("Upload failed ({status}): {details}", {
        status,
        details,
      }),
  },
  {
    pattern: /^Upload failed: ([^\s]+) - (.*)$/s,
    translate: ({ i18n, values: [code, details] }: { i18n: I18n; values: string[] }) =>
      i18n._("Upload failed: {code} - {details}", {
        code,
        details,
      }),
  },
  {
    pattern: /^Could not read the file: (.+)$/,
    translate: ({ i18n, values: [fileName] }: { i18n: I18n; values: string[] }) =>
      i18n._("Could not read the file: {fileName}", {
        fileName,
      }),
  },
  {
    pattern: /^File "(.+)" is empty \(zero bytes\)\. Please select a valid file\.$/,
    translate: ({ i18n, values: [fileName] }: { i18n: I18n; values: string[] }) =>
      i18n._('File "{fileName}" is empty (zero bytes). Please select a valid file.', {
        fileName,
      }),
  },
  {
    pattern:
      /^Skill has more than (\d+) resource files\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._(
        "Skill has more than {maxFiles} resource files. Trim the bundle or split it into multiple skills.",
        {
          maxFiles,
        },
      ),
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
      i18n._(
        'Resource "{fileName}" in skill "{skillName}" is {fileSize} bytes — the per-file limit is {maxSize}.',
        {
          fileName,
          skillName,
          fileSize,
          maxSize,
        },
      ),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [skillName, maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._(
        'Skill "{skillName}" exceeds the {maxSize}-byte total resource limit. Trim the bundle or split it into multiple skills.',
        {
          skillName,
          maxSize,
        },
      ),
  },
  {
    pattern:
      /^Skill "([^"]+)" has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [skillName, maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._(
        'Skill "{skillName}" has more than {maxFiles} resource files. Trim the bundle and try again.',
        {
          skillName,
          maxFiles,
        },
      ),
  },
  {
    pattern: /^The \.zip has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [maxFiles] }: { i18n: I18n; values: string[] }) =>
      i18n._("The .zip has more than {maxFiles} resource files. Trim the bundle and try again.", {
        maxFiles,
      }),
  },
  {
    pattern: /^Resource "([^"]+)" is (\d+) bytes — the per-file limit is (\d+)\.$/,
    translate: ({
      i18n,
      values: [fileName, fileSize, maxSize],
    }: {
      i18n: I18n;
      values: string[];
    }) =>
      i18n._('Resource "{fileName}" is {fileSize} bytes — the per-file limit is {maxSize}.', {
        fileName,
        fileSize,
        maxSize,
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [skillName, maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._(
        'Skill "{skillName}" exceeds the {maxSize}-byte total resource limit. Trim the bundle and try again.',
        {
          skillName,
          maxSize,
        },
      ),
  },
  {
    pattern:
      /^The \.zip exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [maxSize] }: { i18n: I18n; values: string[] }) =>
      i18n._(
        "The .zip exceeds the {maxSize}-byte total resource limit. Trim the bundle and try again.",
        {
          maxSize,
        },
      ),
  },
  {
    pattern: /^Missing SKILL\.md at "(.+)"\.$/,
    translate: ({ i18n, values: [skillPath] }: { i18n: I18n; values: string[] }) =>
      i18n._('Missing SKILL.md at "{skillPath}".', {
        skillPath,
      }),
  },
  {
    pattern: /^Could not open the zip file: (.*)$/s,
    translate: ({ i18n, values: [reason] }: { i18n: I18n; values: string[] }) =>
      i18n._("Could not open the zip file: {reason}", {
        reason,
      }),
  },
  {
    pattern: /^SKILL\.md is invalid: (.*)$/s,
    translate: ({ i18n, values: [message] }: { i18n: I18n; values: string[] }) => {
      const translatedDetails = handleI18nMessage({
        i18n,
        message,
      });
      return i18n._("SKILL.md is invalid: {translatedDetails}", {
        translatedDetails,
      });
    },
  },
  {
    pattern: /^Function name: (.+) is not defined in your code\. Please check your code\.$/,
    translate: ({ i18n, values: [functionName] }: { i18n: I18n; values: string[] }) =>
      i18n._("Function name: {functionName} is not defined in your code. Please check your code.", {
        functionName,
      }),
  },
  {
    pattern: /^Invalid HTTP Action: (.*)$/s,
    translate: ({ i18n, values: [message] }: { i18n: I18n; values: string[] }) => {
      const translatedReason = handleI18nMessage({
        i18n,
        message,
      });
      return i18n._("Invalid HTTP Action: {translatedReason}", {
        translatedReason,
      });
    },
  },
  {
    pattern: /^Post-processing error: (.*)$/s,
    translate: ({ i18n, values: [reason] }: { i18n: I18n; values: string[] }) =>
      i18n._("Post-processing error: {reason}", {
        reason,
      }),
  },
  {
    pattern: /^Unsupported transform engine: (.*)$/,
    translate: ({ i18n, values: [engine] }: { i18n: I18n; values: string[] }) =>
      i18n._("Unsupported transform engine: {engine}", {
        engine,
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
