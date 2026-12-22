const off = { code: null, "code::before": null, "code::after": null, pre: null, "pre code": null, "blockquote p:first-of-type::before": null, "blockquote p:last-of-type::after": null };
module.exports = {
  darkMode: "class",
  theme: { extend: { typography: { DEFAULT: { css: off }, sm: { css: off }, base: { css: off }, lg: { css: off }, xl: { css: off }, "2xl": { css: off } } } },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography"), require("@tailwindcss/container-queries")],
};
