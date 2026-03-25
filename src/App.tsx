import { useState } from "react";
import { Button } from "./components/Button";
import { Card } from "./components/Card";
import { Alert } from "./components/Alert";
import { ProductList } from "./components/ProductCard";
import { Tabs, TabList, Tab, TabPanel } from "./components/Tabs";
import { useCart } from "./hooks/useCart";
import { useFavorites } from "./hooks/useFavorites";
import type { Product } from "./components/ProductCard";
import "./App.css";

const PRODUCTS: Product[] = [
  { id: 1, name: "Notebook Gamer", price: 4999.9, image: "💻", description: "RTX 4060, 16GB RAM", inStock: true },
  { id: 2, name: "Mouse Wireless", price: 199.9, image: "🖱️", description: "Sensor 25000 DPI", inStock: true },
  { id: 3, name: "Teclado Mecânico", price: 349.9, image: "⌨️", description: "Switches Cherry MX", inStock: true },
  { id: 4, name: "Monitor 4K", price: 2899.9, image: "🖥️", description: "32 polegadas, 144Hz", inStock: false },
  { id: 5, name: "Headset", price: 459.9, image: "🎧", description: "Surround 7.1", inStock: true },
  { id: 6, name: "Webcam HD", price: 289.9, image: "📷", description: "1080p, autofoco", inStock: true },
];

function App() {
  const cart = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const [showAlert, setShowAlert] = useState(true);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Aula: Componentização em React</h1>
        <p className="app__subtitle">
          Projeto demonstrativo — do básico ao avançado
        </p>
      </header>

      <main className="app__main">
        {/* NÍVEL 1 — Componentes Básicos */}
        <section className="app__section">
          <h2>Nível 1 — Componentes Básicos</h2>
          <p className="app__desc">Props simples, children, tipagem TypeScript</p>

          <div className="app__demo">
            <Card title="Button — Variantes">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </Card>

            <Card title="Button — Tamanhos">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </Card>

            <Card title="Button — Estados">
              <div style={{ display: "flex", gap: 8 }}>
                <Button loading>Carregando...</Button>
                <Button disabled>Desabilitado</Button>
              </div>
            </Card>
          </div>
        </section>

        {/* NÍVEL 2 — Variantes e Composição */}
        <section className="app__section">
          <h2>Nível 2 — Variantes e Composição</h2>
          <p className="app__desc">CVA para variantes, callback props, renderização de listas</p>

          <h3>Alert com variantes CVA</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
            {showAlert && (
              <Alert type="success" title="Bem-vindo!" dismissible onDismiss={() => setShowAlert(false)}>
                Este alerta pode ser fechado. Clique no X!
              </Alert>
            )}
            {!showAlert && (
              <Button size="sm" variant="outline" onClick={() => setShowAlert(true)}>
                Mostrar alerta novamente
              </Button>
            )}
            <Alert type="info" title="Dica">
              Cada variante é definida com class-variance-authority (CVA).
            </Alert>
            <Alert type="warning" title="Atenção">
              Componentes reutilizáveis economizam tempo e reduzem bugs.
            </Alert>
          </div>

          <h3>ProductCard — Lista + Callbacks + Reuso do Button</h3>
          <ProductList
            products={PRODUCTS}
            favorites={favorites}
            onAddToCart={(product) => cart.addItem(product)}
            onFavorite={(product) => toggleFavorite(product.id)}
          />
        </section>

        {/* NÍVEL 3 — Avançado */}
        <section className="app__section">
          <h2>Nível 3 — Avançado</h2>
          <p className="app__desc">Compound Components, Custom Hooks, Context API</p>

          <div className="app__demo">
            <Card title="Carrinho (useCart hook)">
              {cart.items.length === 0 ? (
                <p>Carrinho vazio. Adicione produtos acima!</p>
              ) : (
                <>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 12px" }}>
                    {cart.items.map((item) => (
                      <li
                        key={item.product.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "8px 0",
                          borderBottom: "1px solid #e2e8f0",
                        }}
                      >
                        <span>
                          {item.product.image} {item.product.name} x{item.quantity}
                        </span>
                        <div style={{ display: "flex", gap: 4 }}>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => cart.updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            -
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => cart.updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => cart.removeItem(item.product.id)}
                          >
                            Remover
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>Total: R$ {cart.totalPrice.toFixed(2)} ({cart.totalItems} itens)</strong>
                    <Button variant="danger" size="sm" onClick={cart.clearCart}>
                      Limpar Carrinho
                    </Button>
                  </div>
                </>
              )}
            </Card>

            <Card title="Tabs (Compound Component)">
              <Tabs defaultTab="como">
                <TabList>
                  <Tab value="como">Como funciona?</Tab>
                  <Tab value="codigo">Código</Tab>
                  <Tab value="vantagens">Vantagens</Tab>
                </TabList>
                <TabPanel value="como">
                  <p>
                    Compound Components usam <strong>Context API</strong> para
                    compartilhar estado entre sub-componentes sem prop drilling.
                  </p>
                </TabPanel>
                <TabPanel value="codigo">
                  <pre style={{
                    background: "#1e293b",
                    color: "#e2e8f0",
                    padding: 16,
                    borderRadius: 8,
                    fontSize: 13,
                    overflow: "auto",
                  }}>
{`<Tabs defaultTab="aba1">
  <TabList>
    <Tab value="aba1">Aba 1</Tab>
    <Tab value="aba2">Aba 2</Tab>
  </TabList>
  <TabPanel value="aba1">
    Conteúdo 1
  </TabPanel>
  <TabPanel value="aba2">
    Conteúdo 2
  </TabPanel>
</Tabs>`}
                  </pre>
                </TabPanel>
                <TabPanel value="vantagens">
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    <li>API declarativa e intuitiva</li>
                    <li>Flexibilidade na composição</li>
                    <li>Sem prop drilling</li>
                    <li>Cada sub-componente é independente</li>
                  </ul>
                </TabPanel>
              </Tabs>
            </Card>
          </div>
        </section>
      </main>

      <footer className="app__footer">
        <p>
          Rode <code>npm run storybook</code> para ver cada componente isolado
        </p>
      </footer>
    </div>
  );
}

export default App;
