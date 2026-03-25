import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import { Alert } from "./Alert";

/**
 * O componente `Alert` exibe mensagens contextuais com **4 variantes de tipo**.
 *
 * Utiliza **CVA (class-variance-authority)** para gerenciar estilos por tipo,
 * e suporta modo `dismissible` com callback `onDismiss`.
 *
 * ### Importacao
 * ```tsx
 * import { Alert } from "@/components/Alert";
 * ```
 *
 * ### Exemplo basico
 * ```tsx
 * <Alert type="success" title="Sucesso!">
 *   Operacao realizada com sucesso.
 * </Alert>
 * ```
 */
const meta: Meta<typeof Alert> = {
  title: "Nivel 2 — Intermediario/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    onDismiss: fn(),
  },
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "warning", "info"],
      description: "Tipo do alerta — define cor e icone",
      table: {
        defaultValue: { summary: "info" },
        type: { summary: '"success" | "error" | "warning" | "info"' },
      },
    },
    title: {
      control: "text",
      description: "Titulo em destaque do alerta",
    },
    dismissible: {
      control: "boolean",
      description: "Exibe botao de fechar (X)",
      table: { defaultValue: { summary: "false" } },
    },
    children: {
      control: "text",
      description: "Mensagem do alerta",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500, width: "100%" }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Alert>;

/** Feedback positivo — operacao concluida com sucesso. */
export const Success: Story = {
  args: { type: "success", title: "Sucesso!", children: "Operacao realizada com sucesso." },
};

/** Feedback negativo — algo deu errado. */
export const Error: Story = {
  args: { type: "error", title: "Erro!", children: "Algo deu errado. Tente novamente." },
};

/** Aviso — acao requer atencao do usuario. */
export const Warning: Story = {
  args: { type: "warning", title: "Atencao", children: "Verifique os dados antes de continuar." },
};

/** Informacao neutra — dica ou contexto adicional. */
export const Info: Story = {
  args: { type: "info", title: "Dica", children: "Use CVA para gerenciar variantes de componentes." },
};

/** Alerta com botao de fechar. O callback `onDismiss` e chamado ao clicar no X. */
export const Dismissible: Story = {
  args: {
    type: "success",
    title: "Fechavel",
    children: "Clique no X para fechar este alerta.",
    dismissible: true,
  },
};

/** Todas as variantes empilhadas para comparacao visual. */
export const TodosOsTipos: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Alert type="success" title="Sucesso!">Cadastro realizado com sucesso.</Alert>
      <Alert type="error" title="Erro!">Falha na conexao com o servidor.</Alert>
      <Alert type="warning" title="Atencao">Sua sessao expira em 5 minutos.</Alert>
      <Alert type="info" title="Informacao">Nova versao disponivel para download.</Alert>
    </div>
  ),
};

/** Cenario real: notificacoes empilhadas com dismiss. */
export const NotificacaoStack: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Alert type="error" title="Pagamento recusado" dismissible>
        O cartao foi recusado. Tente outro metodo de pagamento.
      </Alert>
      <Alert type="warning" title="Estoque baixo" dismissible>
        Apenas 3 unidades restantes deste produto.
      </Alert>
      <Alert type="info" title="Frete gratis">
        Compras acima de R$ 299 tem frete gratis.
      </Alert>
    </div>
  ),
};
