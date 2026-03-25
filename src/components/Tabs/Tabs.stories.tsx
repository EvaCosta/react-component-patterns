import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabList, Tab, TabPanel } from "./Tabs";
import { Alert } from "../Alert";
import { Button } from "../Button";
import { Card } from "../Card";

/**
 * O componente `Tabs` implementa o pattern de **Compound Components**.
 *
 * Sub-componentes (`TabList`, `Tab`, `TabPanel`) compartilham estado via **Context API**,
 * sem necessidade de prop drilling.
 *
 * ### Importacao
 * ```tsx
 * import { Tabs, TabList, Tab, TabPanel } from "@/components/Tabs";
 * ```
 *
 * ### Exemplo basico
 * ```tsx
 * <Tabs defaultTab="aba1">
 *   <TabList>
 *     <Tab value="aba1">Aba 1</Tab>
 *     <Tab value="aba2">Aba 2</Tab>
 *   </TabList>
 *   <TabPanel value="aba1">Conteudo 1</TabPanel>
 *   <TabPanel value="aba2">Conteudo 2</TabPanel>
 * </Tabs>
 * ```
 *
 * ### Patterns demonstrados
 * - **Compound Components** — API declarativa com sub-componentes
 * - **Context API** — estado compartilhado sem prop drilling
 * - **Composicao** — qualquer componente pode ser conteudo de um TabPanel
 */
const meta: Meta<typeof Tabs> = {
  title: "Nivel 3 — Avancado/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 600, width: "100%" }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Tabs>;

/** Tabs basico com 3 abas de texto. */
export const Default: Story = {
  render: () => (
    <Tabs defaultTab="tab1">
      <TabList>
        <Tab value="tab1">Visao Geral</Tab>
        <Tab value="tab2">Detalhes</Tab>
        <Tab value="tab3">Avaliacoes</Tab>
      </TabList>
      <TabPanel value="tab1">
        <p>
          Compound Components permitem criar APIs declarativas onde
          sub-componentes se comunicam via Context, sem prop drilling.
        </p>
      </TabPanel>
      <TabPanel value="tab2">
        <p>
          Cada sub-componente (Tab, TabPanel) usa <code>useContext</code> para
          ler o estado compartilhado do componente raiz (Tabs).
        </p>
      </TabPanel>
      <TabPanel value="tab3">
        <p>
          A validacao com <code>throw new Error</code> garante que os
          sub-componentes so funcionem dentro do Provider.
        </p>
      </TabPanel>
    </Tabs>
  ),
};

/** Tabs com outros componentes da biblioteca dentro — demonstra composicao entre niveis. */
export const ComposicaoCruzada: Story = {
  render: () => (
    <Tabs defaultTab="alerts">
      <TabList>
        <Tab value="alerts">Alertas</Tab>
        <Tab value="buttons">Botoes</Tab>
        <Tab value="cards">Cards</Tab>
      </TabList>
      <TabPanel value="alerts">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Alert type="success" title="Nivel 2 dentro do Nivel 3">
            Alert funciona perfeitamente dentro de TabPanel.
          </Alert>
          <Alert type="info" title="Composicao">
            Componentes independentes podem ser combinados livremente.
          </Alert>
        </div>
      </TabPanel>
      <TabPanel value="buttons">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </TabPanel>
      <TabPanel value="cards">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Card title="Card A">Conteudo do card A</Card>
          <Card title="Card B">Conteudo do card B</Card>
        </div>
      </TabPanel>
    </Tabs>
  ),
};

/** Exemplo real: painel de configuracoes com abas. */
export const PainelDeConfiguracoes: Story = {
  render: () => (
    <Tabs defaultTab="perfil">
      <TabList>
        <Tab value="perfil">Perfil</Tab>
        <Tab value="seguranca">Seguranca</Tab>
        <Tab value="notificacoes">Notificacoes</Tab>
      </TabList>
      <TabPanel value="perfil">
        <Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14 }}>
            <div>
              <label style={{ display: "block", color: "#94a3b8", marginBottom: 4 }}>Nome</label>
              <input
                type="text"
                defaultValue="Ramon Silva"
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "1px solid #e2e8f0",
                  borderRadius: 6,
                  fontSize: 14,
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div>
              <label style={{ display: "block", color: "#94a3b8", marginBottom: 4 }}>Email</label>
              <input
                type="email"
                defaultValue="ramon@email.com"
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  border: "1px solid #e2e8f0",
                  borderRadius: 6,
                  fontSize: 14,
                  boxSizing: "border-box",
                }}
              />
            </div>
            <Button variant="primary" size="sm">Salvar Alteracoes</Button>
          </div>
        </Card>
      </TabPanel>
      <TabPanel value="seguranca">
        <Alert type="warning" title="Autenticacao de dois fatores">
          Recomendamos ativar 2FA para maior seguranca da sua conta.
        </Alert>
      </TabPanel>
      <TabPanel value="notificacoes">
        <Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" defaultChecked /> Emails de marketing
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" defaultChecked /> Notificacoes de pedido
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" /> Newsletter semanal
            </label>
          </div>
        </Card>
      </TabPanel>
    </Tabs>
  ),
};
