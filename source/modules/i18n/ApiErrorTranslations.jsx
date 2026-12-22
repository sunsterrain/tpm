let errorMessages = new Map([
  [
    "Please enter a valid email.",
    {
      id: "fwrPh4",
    },
  ],
  [
    "Invalid or expired code.",
    {
      id: "IPFW7P",
    },
  ],
  [
    "Your account has been suspended. Please contact support@typingmind.com for more information.",
    {
      id: "aXte4T",
    },
  ],
  [
    "User not found.",
    {
      id: "siJgSI",
    },
  ],
  [
    "Passkey not found.",
    {
      id: "ye3znC",
    },
  ],
  [
    "Failed to verify passkey.",
    {
      id: "bXoAqt",
    },
  ],
  [
    "Failed to verify passkey. Please try other login options.",
    {
      id: "A8dQH4",
    },
  ],
  [
    "This action is only available for individual Cloud Sync accounts.",
    {
      id: "LzRD-5",
    },
  ],
  [
    "Please log in to your Cloud Sync account and try again.",
    {
      id: "z2Td8O",
    },
  ],
  [
    "Something went wrong. Please try again.",
    {
      id: "fWsBTs",
    },
  ],
  [
    "Failed to create passkey. Please try again.",
    {
      id: "2up-Ue",
    },
  ],
  [
    "Passkey already registered with this device.",
    {
      id: "ec-RyP",
    },
  ],
  [
    "Failed to verify passkey registration.",
    {
      id: "Qgt0fh",
    },
  ],
  [
    "Invalid API key or the API key has been revoked.",
    {
      id: "HH6beI",
    },
  ],
  [
    "AI agent not found.",
    {
      id: "XyANfh",
    },
  ],
  [
    "Please select a .zip file.",
    {
      id: "OueBfL",
    },
  ],
  [
    "The zip file appears to be empty.",
    {
      id: "vCO8kJ",
    },
  ],
  [
    "Please select a SKILL.md file.",
    {
      id: "rAq2My",
    },
  ],
  [
    "No SKILL.md found at the root of the zip. Make sure the archive contains a SKILL.md file.",
    {
      id: "Vfok9U",
    },
  ],
  [
    'No SKILL.md found in the zip. Expected a SKILL.md at the root, inside subfolders under a "skills/" folder, or directly in top-level subfolders.',
    {
      id: "_cN4iG",
    },
  ],
  [
    "URL is required.",
    {
      id: "ExR0Fr",
    },
  ],
  [
    "URL must start with http:// or https://",
    {
      id: "3VnYUR",
    },
  ],
  [
    "Method must be one of GET, POST, PUT, DELETE.",
    {
      id: "4V2kWZ",
    },
  ],
  [
    "OpenAI Function Spec is required.",
    {
      id: "4cpPCu",
    },
  ],
  [
    'OpenAI Function Spec must have a "name" property.',
    {
      id: "LWocrQ",
    },
  ],
  [
    'OpenAI Function Spec must have a "description" property.',
    {
      id: "_xxPLj",
    },
  ],
  [
    "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
    {
      id: "xJggb1",
    },
  ],
  [
    "Code implementation is required.",
    {
      id: "sVBJ9u",
    },
  ],
  [
    "MCP server configuration is required.",
    {
      id: "4u7GWO",
    },
  ],
  [
    "Invalid User Settings: JSON string must be an array",
    {
      id: "bn6wUg",
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
    {
      id: "K3R0HV",
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
    {
      id: "DhpJA_",
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
    {
      id: "XXmo3I",
    },
  ],
  [
    'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
    {
      id: "SpJgYH",
    },
  ],
  [
    "`description` is required (1-1024 chars, what + when to use).",
    {
      id: "bcO_d2",
    },
  ],
  [
    "networkAccess must be a boolean.",
    {
      id: "kS5jaa",
    },
  ],
  [
    "License key not found for the given Paddle Transaction ID. Please contact support if you have just made the purchase.",
    {
      id: "dhBLT-",
    },
  ],
  [
    "This license key is already on the Premium plan. Refresh the app to see it.",
    {
      id: "CNB_Mb",
    },
  ],
  [
    "This license key cannot be upgraded.",
    {
      id: "jh2bS2",
    },
  ],
  [
    "Invalid request.",
    {
      id: "lOyHVQ",
    },
  ],
  [
    "No Paddle customer found for this account.",
    {
      id: "9bXlB4",
    },
  ],
  [
    "Too many requests. Please try again later.",
    {
      id: "M68C8m",
    },
  ],
  [
    "Failed to create portal session.",
    {
      id: "xcppnS",
    },
  ],
  [
    "Subscription not found.",
    {
      id: "uo7UmH",
    },
  ],
  [
    "Invalid plan.",
    {
      id: "96cp3G",
    },
  ],
  [
    "Invalid plan selected.",
    {
      id: "lKsvVE",
    },
  ],
  [
    "Too many requests. Please try again in a moment.",
    {
      id: "ZSYZCQ",
    },
  ],
  [
    "You must be signed in.",
    {
      id: "R442or",
    },
  ],
  [
    "The request is too large.",
    {
      id: "KuZJCM",
    },
  ],
  [
    "Failed to subscribe to the newsletter. Please try again.",
    {
      id: "kXRNtI",
    },
  ],
  [
    "Please enter a valid email address.",
    {
      id: "Wq6Wcm",
    },
  ],
  [
    "Verification is temporarily unavailable. Please try again later.",
    {
      id: "jzSaYE",
    },
  ],
  [
    "Please complete the verification and submit again.",
    {
      id: "uqztqT",
    },
  ],
  [
    "Please complete the verification and try again.",
    {
      id: "r06yiz",
    },
  ],
  [
    "Please refresh this page and try again.",
    {
      id: "mF45Co",
    },
  ],
  [
    "Missing or invalid license key",
    {
      id: "_6eLT9",
    },
  ],
  [
    "This license key was replaced. Check your email for the new one.",
    {
      id: "3mLs3t",
    },
  ],
  [
    "License not found.",
    {
      id: "0UL_jG",
    },
  ],
  [
    "This key was already replaced. Check your email for the new one.",
    {
      id: "Fl4yTw",
    },
  ],
  [
    "You can replace this key 3 times a day. Try again tomorrow.",
    {
      id: "L5mUbU",
    },
  ],
  [
    "This key can't be replaced here. Contact support@typingmind.com to replace it.",
    {
      id: "cctYSy",
    },
  ],
  [
    "This license key has been revoked.",
    {
      id: "djkjkK",
    },
  ],
  [
    "Too many devices activated with this license key. Please try again later.",
    {
      id: "71WaD8",
    },
  ],
  [
    "This license key has been unlinked from this device. Please try enter the license key again.",
    {
      id: "iaiPHB",
    },
  ],
  [
    "This license's key was replaced. Reload the page and try again.",
    {
      id: "prn1WD",
    },
  ],
  [
    "Couldn't send the email. Try again.",
    {
      id: "6NHgV0",
    },
  ],
  [
    "Couldn't send the code. Try again.",
    {
      id: "KjwNjR",
    },
  ],
  [
    "Enter a valid email.",
    {
      id: "sez-uv",
    },
  ],
  [
    "This license already belongs to that email.",
    {
      id: "5nQEXZ",
    },
  ],
  [
    "Request a new code.",
    {
      id: "re2DcH",
    },
  ],
  [
    "Invoice not found.",
    {
      id: "odzFca",
    },
  ],
  [
    "This license was moved to another email. Its owner can get the key from the License Manager.",
    {
      id: "UW81Jl",
    },
  ],
  [
    "This invoice was paid from another account. Contact support@typingmind.com for a copy.",
    {
      id: "ScJTjj",
    },
  ],
  [
    "Couldn't get this invoice. Contact support@typingmind.com.",
    {
      id: "Wmo6db",
    },
  ],
  [
    "Enter a valid referral code.",
    {
      id: "ZUshoy",
    },
  ],
  [
    "That referral code isn't valid.",
    {
      id: "72r3Mu",
    },
  ],
  [
    "You can't use your own referral code.",
    {
      id: "2tFnL6",
    },
  ],
  [
    "The 30-day referral bonus claim window has expired.",
    {
      id: "r70p1J",
    },
  ],
  [
    "A referral bonus has already been claimed for this license.",
    {
      id: "A5JQjN",
    },
  ],
  [
    "This referrer has reached the referral bonus limit.",
    {
      id: "R9An7j",
    },
  ],
  [
    "This license is already on Premium.",
    {
      id: "MTDZEi",
    },
  ],
  [
    "This license can't be upgraded.",
    {
      id: "eYaMNn",
    },
  ],
  [
    "Too many emails were sent to this address recently. Try again later.",
    {
      id: "6iHc6w",
    },
  ],
  [
    "License Key not found. Please check your input and try again.",
    {
      id: "xeQrDD",
    },
  ],
  [
    "This subscription change would charge less than the minimum payment amount for today. Please increase your update (for example, add more seats or add-ons, or choose a larger plan change) and try again.",
    {
      id: "KenTIQ",
    },
  ],
  [
    'You already have an active Cloud subscription. Please use the "Update plan" button on your existing subscription instead of purchasing a new one.',
    {
      id: "bC3_Nb",
    },
  ],
  [
    "Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup first.",
    {
      id: "WR9573",
    },
  ],
  [
    "Could not read the file.",
    {
      id: "FEDctt",
    },
  ],
  [
    "Storage quota exceeded. Please free up some space.",
    {
      id: "XnZzkT",
    },
  ],
  [
    "Cloud Sync account not found. Please log in and try again.",
    {
      id: "_U_4zq",
    },
  ],
  [
    "Network error. Please check your internet connection and try again.",
    {
      id: "C_YBWE",
    },
  ],
  [
    "You are uploading too many files too quickly. Please wait a bit and try again later.",
    {
      id: "1McOvl",
    },
  ],
  [
    "You have reached your storage limit. Please upgrade your cloud sync plan or delete some files before uploading more.",
    {
      id: "tDtwvh",
    },
  ],
  [
    "Too many files were deleted and uploaded again in the last 31 days. Uploads will resume as those deleted files expire.",
    {
      id: "Dgiu4r",
    },
  ],
  [
    "Unauthorized or your session has expired, please refresh the page and try again.",
    {
      id: "xRrOHo",
    },
  ],
  [
    "Your session has been expired, please refresh the page and try again.",
    {
      id: "HD0Ij4",
    },
  ],
  [
    "Upload failed",
    {
      id: "b3Thhd",
    },
  ],
  [
    "File size exceeds the maximum limit",
    {
      id: "J9sHGf",
    },
  ],
  [
    "Server configuration error: Invalid AWS credentials",
    {
      id: "peLi3K",
    },
  ],
  [
    "Server configuration error: Invalid AWS signature",
    {
      id: "KyzRqW",
    },
  ],
  [
    "Access denied to upload location",
    {
      id: "0FTIeF",
    },
  ],
  [
    "Invalid file or upload parameters",
    {
      id: "ia30BI",
    },
  ],
  [
    "Server configuration error: S3 bucket not found",
    {
      id: "5syb_5",
    },
  ],
  [
    "Network error during upload",
    {
      id: "Um8LKk",
    },
  ],
  [
    "Upload aborted",
    {
      id: "qyFLzy",
    },
  ],
  [
    "You have reached your upload limit. Please try again later.",
    {
      id: "dBU1zF",
    },
  ],
  [
    "Blob storage is not configured for this instance.",
    {
      id: "jkaJgR",
    },
  ],
  [
    "Public files must be PNG, JPEG, GIF, WebP, BMP, ICO, AVIF or HEIC/HEIF images of 10 MB or less.",
    {
      id: "gQkcf4",
    },
  ],
  [
    "The uploaded file is too big. Please upload a smaller file.",
    {
      id: "VqAyQC",
    },
  ],
]);
let items = [
  {
    pattern:
      /^Create a TypingMind Cloud account with (.+) first, then claim the bonus\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "dEHMpH",
        values: {
          email: value,
        },
      }),
  },
  {
    pattern: /^Too many attempts\. Try again in (\d+) minutes?\.$/,
    translate: ({ i18n, values: [value] }) =>
      Number(value) === 1
        ? i18n._({
            id: "cnkJvp",
          })
        : i18n._({
            id: "-nfzWv",
            values: {
              minutes: value,
            },
          }),
  },
  {
    pattern: /^The uploaded file is too big, max file size is (.+)\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "0O-08f",
        values: {
          maxFileSize: value,
        },
      }),
  },
  {
    pattern: /^Failed to get pre-signed URL \(Status: (\d+)\)$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "Hl9ufY",
        values: {
          status: value,
        },
      }),
  },
  {
    pattern: /^Upload failed \((\d+)\): (.*)$/s,
    translate: ({ i18n, values: [value, value2] }) =>
      i18n._({
        id: "iTp2Aw",
        values: {
          status: value,
          details: value2,
        },
      }),
  },
  {
    pattern: /^Upload failed: ([^\s]+) - (.*)$/s,
    translate: ({ i18n, values: [value, value2] }) =>
      i18n._({
        id: "qm_OaW",
        values: {
          code: value,
          details: value2,
        },
      }),
  },
  {
    pattern: /^Could not read the file: (.+)$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "D26ZGh",
        values: {
          fileName: value,
        },
      }),
  },
  {
    pattern:
      /^File "(.+)" is empty \(zero bytes\)\. Please select a valid file\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "-E5a9P",
        values: {
          fileName: value,
        },
      }),
  },
  {
    pattern:
      /^Skill has more than (\d+) resource files\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "4eDmYx",
        values: {
          maxFiles: value,
        },
      }),
  },
  {
    pattern:
      /^Resource "([^"]+)" in skill "([^"]+)" is (\d+) bytes — the per-file limit is (\d+)\.$/,
    translate: ({ i18n, values: [value, value2, value3, value4] }) =>
      i18n._({
        id: "HUc4CH",
        values: {
          fileName: value,
          skillName: value2,
          fileSize: value3,
          maxSize: value4,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle or split it into multiple skills\.$/,
    translate: ({ i18n, values: [value, value2] }) =>
      i18n._({
        id: "zNn4-z",
        values: {
          skillName: value,
          maxSize: value2,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [value, value2] }) =>
      i18n._({
        id: "-zXUE-",
        values: {
          skillName: value,
          maxFiles: value2,
        },
      }),
  },
  {
    pattern:
      /^The \.zip has more than (\d+) resource files\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "5LgxYK",
        values: {
          maxFiles: value,
        },
      }),
  },
  {
    pattern:
      /^Resource "([^"]+)" is (\d+) bytes — the per-file limit is (\d+)\.$/,
    translate: ({ i18n, values: [value, value2, value3] }) =>
      i18n._({
        id: "oO-xZO",
        values: {
          fileName: value,
          fileSize: value2,
          maxSize: value3,
        },
      }),
  },
  {
    pattern:
      /^Skill "([^"]+)" exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [value, value2] }) =>
      i18n._({
        id: "31PR1t",
        values: {
          skillName: value,
          maxSize: value2,
        },
      }),
  },
  {
    pattern:
      /^The \.zip exceeds the (\d+)-byte total resource limit\. Trim the bundle and try again\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "Yf_d0A",
        values: {
          maxSize: value,
        },
      }),
  },
  {
    pattern: /^Missing SKILL\.md at "(.+)"\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "ZVIpoR",
        values: {
          skillPath: value,
        },
      }),
  },
  {
    pattern: /^Could not open the zip file: (.*)$/s,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "23zGo0",
        values: {
          reason: value,
        },
      }),
  },
  {
    pattern: /^SKILL\.md is invalid: (.*)$/s,
    translate: ({ i18n, values: [value] }) => {
      let handleI18nMessageResult = handleI18nMessage({
        i18n,
        message: value,
      });
      return i18n._({
        id: "IFZmeV",
        values: {
          translatedDetails: handleI18nMessageResult,
        },
      });
    },
  },
  {
    pattern:
      /^Function name: (.+) is not defined in your code\. Please check your code\.$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "iS-zlW",
        values: {
          functionName: value,
        },
      }),
  },
  {
    pattern: /^Invalid HTTP Action: (.*)$/s,
    translate: ({ i18n, values: [value] }) => {
      let handleI18nMessageResult = handleI18nMessage({
        i18n,
        message: value,
      });
      return i18n._({
        id: "1hDZI2",
        values: {
          translatedReason: handleI18nMessageResult,
        },
      });
    },
  },
  {
    pattern: /^Post-processing error: (.*)$/s,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "Bh6s7t",
        values: {
          reason: value,
        },
      }),
  },
  {
    pattern: /^Unsupported transform engine: (.*)$/,
    translate: ({ i18n, values: [value] }) =>
      i18n._({
        id: "kWwe5d",
        values: {
          engine: value,
        },
      }),
  },
];
function handleI18nMessage({ i18n, message }) {
  if (typeof message != "string") return message;
  let value = errorMessages.get(message);
  if (value) return i18n._(value);
  for (let { pattern, translate } of items) {
    let match = message.match(pattern);
    if (match)
      return translate({
        i18n,
        values: match.slice(1),
      });
  }
  return message;
}
export { handleI18nMessage };
