import containerQueries from "@tailwindcss/container-queries";
import forms from "@tailwindcss/forms";
import typography from "@tailwindcss/typography";
import defaultTheme from "tailwindcss/defaultTheme.js";
import plugin from "tailwindcss/plugin.js";

/**
 * The app draws code blocks and quotes itself, so the typography plugin leaves
 * them alone. Only `prose-base` keeps the plugin's size for inline code.
 */
const quoteMarks = {
  "blockquote p:first-of-type::before": null,
  "blockquote p:last-of-type::after": null,
};
const codeBlocks = { pre: null, "pre code": null };
const inlineCode = { code: null, "code::before": null, "code::after": null };
const withoutCodeStyles = { css: { ...inlineCode, ...codeBlocks, ...quoteMarks } };

/** Styles for devices with a mouse or trackpad: `pointer-fine:opacity-0`. */
const pointerFineVariant = plugin(({ addVariant }) => {
  addVariant("pointer-fine", "@media (pointer: fine)");
});

/** @type {import("tailwindcss").Config} */
export default {
  darkMode: "class",
  content: {
    relative: true,
    files: [
      "./{application,features,pages,services,shared}/**/*.{ts,tsx,jsx}",
      "./i18n/*.{ts,tsx}",
    ],
  },
  // Reads like a class to Tailwind, but it is code: `!hidden && ...`.
  blocklist: ["!hidden"],
  theme: {
    screens: { xs: "475px", ...defaultTheme.screens },
    extend: {
      fontFamily: { inter: ["var(--font-inter)", "sans-serif"] },
      keyframes: { "pop-in": { from: { opacity: "0", transform: "scale(.95)" } } },
      animation: { "pop-in": "pop-in 100ms cubic-bezier(0, 0, 0.2, 1)" },
      typography: {
        DEFAULT: withoutCodeStyles,
        sm: withoutCodeStyles,
        base: { css: quoteMarks },
        lg: withoutCodeStyles,
        xl: withoutCodeStyles,
        "2xl": withoutCodeStyles,
      },
    },
  },
  plugins: [forms, typography, containerQueries, pointerFineVariant],
};
