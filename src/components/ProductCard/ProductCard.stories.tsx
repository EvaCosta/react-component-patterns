import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "storybook/test";
import { ProductCard, ProductList } from "./ProductCard";
import type { Product } from "./ProductCard";

const sampleProduct: Product = {
  id: 1,
  name: "Notebook Gamer",
  price: 4999.90,
  image: "💻",
  description: "RTX 4060, 16GB RAM, SSD 512GB",
  inStock: true,
};

const catalog: Product[] = [
  { id: 1, name: "Notebook Gamer", price: 4999.90, image: "💻", description: "RTX 4060, 16GB RAM", inStock: true },
  { id: 2, name: "Mouse Wireless", price: 199.90, image: "🖱️", description: "Sensor 25000 DPI", inStock: true },
  { id: 3, name: "Teclado Mecanico", price: 349.90, image: "⌨️", description: "Switches Cherry MX", inStock: true },
  { id: 4, name: "Monitor 4K", price: 2899.90, image: "🖥️", description: "32 polegadas, 144Hz", inStock: false },
  { id: 5, name: "Headset 7.1", price: 459.90, image: "🎧", description: "Surround virtual", inStock: true },
  { id: 6, name: "Webcam HD", price: 289.90, image: "📷", description: "1080p, autofoco", inStock: true },
];

/**
 * O `ProductCard` demonstra **callback props** e **reuso de componentes**.
 *
 * Ele nao gerencia estado — apenas **notifica o pai** via `onAddToCart` e `onFavorite`.
 * Internamente, reutiliza o componente `<Button>` que criamos no Nivel 1.
 *
 * O `ProductList` mapeia um array de produtos usando `.map()` com `key`.
 *
 * ### Importacao
 * ```tsx
 * import { ProductCard, ProductList } from "@/components/ProductCard";
 * ```
 *
 * ### Patterns demonstrados
 * - **Callback props** — filho avisa o pai via funcao
 * - **Reuso** — reutiliza `<Button>` do Nivel 1
 * - **List rendering** — `.map()` com `key` obrigatoria
 * - **Separacao de responsabilidades** — `ProductCard` = 1 item, `ProductList` = N itens
 */
const meta: Meta<typeof ProductCard> = {
  title: "Nivel 2 — Intermediario/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  args: {
    onAddToCart: fn(),
    onFavorite: fn(),
  },
  argTypes: {
    product: {
      description: "Objeto com dados do produto",
    },
    isFavorited: {
      control: "boolean",
      description: "Se o produto esta favoritado",
      table: { defaultValue: { summary: "false" } },
    },
    onAddToCart: {
      description: "Callback chamado ao clicar em Adicionar",
      table: { type: { summary: "(product: Product) => void" } },
    },
    onFavorite: {
      description: "Callback chamado ao clicar no coracao",
      table: { type: { summary: "(product: Product) => void" } },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 260 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof ProductCard>;

/** Card de produto padrao com estoque disponivel. */
export const Default: Story = {
  args: { product: sampleProduct },
};

/** Produto favoritado — coracao vermelho. */
export const Favoritado: Story = {
  args: { product: sampleProduct, isFavorited: true },
};

/** Produto sem estoque — botao desabilitado e opacidade reduzida. */
export const SemEstoque: Story = {
  args: {
    product: { ...sampleProduct, id: 99, inStock: false },
  },
};

/** Lista completa com favoritos interativos. Clique nos coracoes! */
export const CatalogoInterativo: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 900 }}>
        <Story />
      </div>
    ),
  ],
  render: () => {
    const [favorites, setFavorites] = useState<number[]>([2]);

    const toggleFav = (id: number) =>
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
      );

    return (
      <ProductList
        products={catalog}
        favorites={favorites}
        onAddToCart={(p) => console.log("Adicionado ao carrinho:", p.name)}
        onFavorite={(p) => toggleFav(p.id)}
      />
    );
  },
};
