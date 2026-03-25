import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button";

/**
 * O componente `Card` e um container generico que aceita qualquer conteudo via `children`.
 *
 * Demonstra o principio de **composicao** — o Card nao sabe o que tem dentro dele,
 * e isso o torna extremamente reutilizavel.
 *
 * ### Importacao
 * ```tsx
 * import { Card } from "@/components/Card";
 * ```
 *
 * ### Exemplo basico
 * ```tsx
 * <Card title="Titulo">
 *   <p>Qualquer conteudo aqui</p>
 * </Card>
 * ```
 */
const meta: Meta<typeof Card> = {
  title: "Nivel 1 — Basico/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Titulo opcional exibido no topo do card",
    },
    children: {
      control: "text",
      description: "Conteudo do card — aceita qualquer ReactNode",
    },
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

/** Card com titulo e conteudo simples em texto. */
export const ComTitulo: Story = {
  args: {
    title: "Meu Card",
    children: "Conteudo simples dentro do card.",
  },
};

/** Card sem titulo — util quando o contexto ja e claro. */
export const SemTitulo: Story = {
  args: {
    children: "Card sem titulo — so com conteudo.",
  },
};

/** Demonstra **composicao**: Button dentro de Card. Dois componentes independentes trabalhando juntos. */
export const ComposicaoComButtons: Story = {
  render: () => (
    <Card title="Acoes disponiveis">
      <div style={{ display: "flex", gap: 8 }}>
        <Button variant="primary">Salvar</Button>
        <Button variant="outline">Cancelar</Button>
        <Button variant="danger">Deletar</Button>
      </div>
    </Card>
  ),
};

/** Card com conteudo rico — dados estruturados. */
export const PerfilDeUsuario: Story = {
  render: () => (
    <Card title="Informacoes do Usuario">
      <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>Nome</span>
          <strong>Ramon Silva</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>Email</span>
          <strong>ramon@email.com</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#94a3b8" }}>Cargo</span>
          <strong>Dev React</strong>
        </div>
        <hr style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "4px 0" }} />
        <Button variant="outline" size="sm">Editar Perfil</Button>
      </div>
    </Card>
  ),
};

/** Multiplos cards lado a lado — demonstra grid layout. */
export const GridDeCards: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, maxWidth: 800 }}>
      <Card title="Usuarios">
        <p style={{ fontSize: 32, fontWeight: 700, color: "#6366f1", margin: 0 }}>1.234</p>
        <p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>+12% este mes</p>
      </Card>
      <Card title="Receita">
        <p style={{ fontSize: 32, fontWeight: 700, color: "#10b981", margin: 0 }}>R$ 45k</p>
        <p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>+8% este mes</p>
      </Card>
      <Card title="Pedidos">
        <p style={{ fontSize: 32, fontWeight: 700, color: "#f59e0b", margin: 0 }}>892</p>
        <p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>+3% este mes</p>
      </Card>
    </div>
  ),
};
