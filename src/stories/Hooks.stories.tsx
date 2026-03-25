import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProductList } from "../components/ProductCard";
import { Alert } from "../components/Alert";
import { useCart } from "../hooks/useCart";
import { useFavorites } from "../hooks/useFavorites";
import type { Product } from "../components/ProductCard";

const catalog: Product[] = [
  { id: 1, name: "Notebook Gamer", price: 4999.90, image: "💻", description: "RTX 4060, 16GB RAM", inStock: true },
  { id: 2, name: "Mouse Wireless", price: 199.90, image: "🖱️", description: "Sensor 25000 DPI", inStock: true },
  { id: 3, name: "Teclado Mecanico", price: 349.90, image: "⌨️", description: "Cherry MX Blue", inStock: true },
  { id: 4, name: "Monitor 4K", price: 2899.90, image: "🖥️", description: "32 polegadas, 144Hz", inStock: false },
];

/**
 * **Custom Hooks** encapsulam logica de estado reutilizavel.
 *
 * Diferente de componentes, hooks nao renderizam nada — eles fornecem
 * **estado + acoes** que qualquer componente pode consumir.
 *
 * ### Hooks deste projeto
 *
 * - `useCart()` — gerencia carrinho de compras (add, remove, update, clear, totais)
 * - `useFavorites()` — toggle de favoritos por ID
 *
 * ### Exemplo
 * ```tsx
 * function MinhaLoja() {
 *   const cart = useCart();
 *   const { favorites, toggleFavorite } = useFavorites();
 *
 *   return (
 *     <ProductList
 *       products={produtos}
 *       favorites={favorites}
 *       onAddToCart={cart.addItem}
 *       onFavorite={(p) => toggleFavorite(p.id)}
 *     />
 *   );
 * }
 * ```
 */

function HooksPlaceholder() {
  return <div />;
}

const meta: Meta<typeof HooksPlaceholder> = {
  title: "Nivel 3 — Avancado/Hooks",
  component: HooksPlaceholder,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof HooksPlaceholder>;

/** Demonstracao completa: catalogo com carrinho e favoritos, tudo gerenciado por hooks. */
export const LojaCompleta: Story = {
  parameters: { layout: "padded" },
  render: () => {
    const cart = useCart();
    const { favorites, toggleFavorite } = useFavorites();

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
        <Alert type="info" title="Custom Hooks em acao">
          Esta demo usa <strong>useCart()</strong> e <strong>useFavorites()</strong> para
          gerenciar estado. Adicione produtos ao carrinho e favorite-os!
        </Alert>

        <div>
          <h3 style={{ margin: "0 0 12px", color: "#1e293b", fontSize: 18 }}>Catalogo</h3>
          <ProductList
            products={catalog}
            favorites={favorites}
            onAddToCart={(p) => cart.addItem(p)}
            onFavorite={(p) => toggleFavorite(p.id)}
          />
        </div>

        <Card title={`Carrinho (${cart.totalItems} itens)`}>
          {cart.items.length === 0 ? (
            <p style={{ color: "#94a3b8", margin: 0 }}>
              Carrinho vazio. Clique em "Adicionar" nos produtos acima.
            </p>
          ) : (
            <>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px" }}>
                {cart.items.map((item) => (
                  <li
                    key={item.product.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 0",
                      borderBottom: "1px solid #f1f5f9",
                      fontSize: 14,
                    }}
                  >
                    <span>
                      {item.product.image} <strong>{item.product.name}</strong>
                      <span style={{ color: "#94a3b8" }}> x{item.quantity}</span>
                    </span>
                    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                      <span style={{ color: "#6366f1", fontWeight: 600, marginRight: 8 }}>
                        R$ {(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <Button size="sm" variant="outline" onClick={() => cart.updateQuantity(item.product.id, item.quantity - 1)}>
                        -
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => cart.updateQuantity(item.product.id, item.quantity + 1)}>
                        +
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => cart.removeItem(item.product.id)}>
                        X
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 12,
                  borderTop: "2px solid #e2e8f0",
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 700, color: "#1e293b" }}>
                  Total: R$ {cart.totalPrice.toFixed(2)}
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <Button variant="danger" size="sm" onClick={cart.clearCart}>
                    Limpar
                  </Button>
                  <Button variant="primary" size="sm">
                    Finalizar Compra
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>

        {favorites.length > 0 && (
          <Alert type="success" title={`${favorites.length} favorito(s)`}>
            IDs favoritados: [{favorites.join(", ")}]
          </Alert>
        )}
      </div>
    );
  },
};
