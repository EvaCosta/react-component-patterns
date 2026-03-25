import type { Preview } from "@storybook/react-vite";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
    options: {
      storySort: {
        order: [
          "Introducao",
          "Nivel 1 — Basico",
          ["Button", "Card"],
          "Nivel 2 — Intermediario",
          ["Alert", "ProductCard"],
          "Nivel 3 — Avancado",
          ["Tabs", "Hooks"],
        ],
      },
    },
    layout: "centered",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#f8fafc" },
        { name: "white", value: "#ffffff" },
        { name: "dark", value: "#1e293b" },
      ],
    },
  },
  tags: ["autodocs"],
};

export default preview;
