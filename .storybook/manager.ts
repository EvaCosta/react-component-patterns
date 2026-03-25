import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

const theme = create({
  base: "light",
  brandTitle: "React Component Library",
  brandUrl: "https://github.com/evacosta",
  brandTarget: "_blank",

  // Typography
  fontBase: '"Inter", system-ui, -apple-system, sans-serif',
  fontCode: '"Fira Code", "JetBrains Mono", monospace',

  // Colors
  colorPrimary: "#6366f1",
  colorSecondary: "#6366f1",

  // UI
  appBg: "#f8fafc",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#e2e8f0",
  appBorderRadius: 8,

  // Text
  textColor: "#1e293b",
  textInverseColor: "#ffffff",
  textMutedColor: "#94a3b8",

  // Toolbar
  barTextColor: "#64748b",
  barSelectedColor: "#6366f1",
  barHoverColor: "#6366f1",
  barBg: "#ffffff",

  // Form
  inputBg: "#ffffff",
  inputBorder: "#e2e8f0",
  inputTextColor: "#1e293b",
  inputBorderRadius: 6,
});

addons.setConfig({
  theme,
  sidebar: {
    showRoots: true,
  },
});
