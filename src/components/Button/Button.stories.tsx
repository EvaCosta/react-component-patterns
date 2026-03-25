import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import { Button } from "./Button";

/**
 * O componente `Button` e o bloco de construcao mais basico da biblioteca.
 *
 * Suporta **4 variantes visuais**, **3 tamanhos** e estados de **loading/disabled**.
 *
 * Utiliza **CVA (class-variance-authority)** para gerenciar variantes de forma declarativa,
 * e estende `React.ButtonHTMLAttributes` para aceitar qualquer prop nativa de `<button>`.
 *
 * ### Importacao
 * ```tsx
 * import { Button } from "@/components/Button";
 * ```
 *
 * ### Exemplo basico
 * ```tsx
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Salvar
 * </Button>
 * ```
 */
const meta: Meta<typeof Button> = {
  title: "Nivel 1 — Basico/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "danger"],
      description: "Estilo visual do botao",
      table: {
        defaultValue: { summary: "primary" },
        type: { summary: '"primary" | "secondary" | "outline" | "danger"' },
      },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Tamanho do botao",
      table: {
        defaultValue: { summary: "md" },
        type: { summary: '"sm" | "md" | "lg"' },
      },
    },
    loading: {
      control: "boolean",
      description: "Exibe spinner e desabilita o botao",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: "boolean",
      description: "Desabilita interacao com o botao",
      table: { defaultValue: { summary: "false" } },
    },
    children: {
      control: "text",
      description: "Conteudo do botao",
    },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

/** Variante padrao — usado para acoes principais (CTAs). */
export const Primary: Story = {
  args: { children: "Botao Primary", variant: "primary" },
};

/** Para acoes secundarias que nao competem com o CTA. */
export const Secondary: Story = {
  args: { children: "Botao Secondary", variant: "secondary" },
};

/** Para acoes terciarias ou onde o fundo precisa ser transparente. */
export const Outline: Story = {
  args: { children: "Botao Outline", variant: "outline" },
};

/** Para acoes destrutivas como deletar, remover ou cancelar. */
export const Danger: Story = {
  args: { children: "Botao Danger", variant: "danger" },
};

/** Comparacao visual de todos os tamanhos lado a lado. */
export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

/** Estado de loading — exibe spinner e bloqueia interacao. Ideal para submissao de forms. */
export const Loading: Story = {
  args: { children: "Salvando...", loading: true },
};

/** Estado desabilitado — impede clique e reduz opacidade. */
export const Disabled: Story = {
  args: { children: "Desabilitado", disabled: true },
};

/** Visao geral de todas as variantes em um unico painel. */
export const TodasAsVariantes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Button variant="primary" size="sm">Primary SM</Button>
        <Button variant="primary" size="md">Primary MD</Button>
        <Button variant="primary" size="lg">Primary LG</Button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Button variant="secondary" size="sm">Secondary SM</Button>
        <Button variant="secondary" size="md">Secondary MD</Button>
        <Button variant="secondary" size="lg">Secondary LG</Button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Button variant="outline" size="sm">Outline SM</Button>
        <Button variant="outline" size="md">Outline MD</Button>
        <Button variant="outline" size="lg">Outline LG</Button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Button variant="danger" size="sm">Danger SM</Button>
        <Button variant="danger" size="md">Danger MD</Button>
        <Button variant="danger" size="lg">Danger LG</Button>
      </div>
    </div>
  ),
};
