# Aula: Componentização em React

## O que é Componentização?

Componentização é o princípio de **dividir a interface em pedaços pequenos, independentes e reutilizáveis**. Cada componente tem uma responsabilidade única e pode ser combinado com outros para formar interfaces complexas.

### Por que componentizar?

```
❌ SEM componentização:
Um único arquivo com 500 linhas, tudo misturado.
Se precisa mudar o botão, mexe no arquivo inteiro.
Se quer reutilizar o card em outra página, copia e cola.

✅ COM componentização:
Cada pedaço é um componente isolado.
Muda o botão em um lugar → muda em toda a aplicação.
Reutiliza o card importando em qualquer página.
```

**Benefícios:**
- **Reutilização** — escreve uma vez, usa em qualquer lugar
- **Manutenção** — muda em um lugar, reflete em todos
- **Testabilidade** — testa cada pedaço isoladamente
- **Organização** — cada arquivo tem uma responsabilidade clara
- **Colaboração** — cada pessoa pode trabalhar em um componente diferente

---

## Estrutura de pastas do projeto

```
src/
├── components/
│   ├── Button/              ← Nível 1
│   │   ├── Button.tsx       ← Componente
│   │   ├── Button.css       ← Estilos
│   │   └── index.ts         ← Barrel export
│   ├── Card/                ← Nível 1
│   ├── Alert/               ← Nível 2
│   ├── ProductCard/         ← Nível 2
│   └── Tabs/                ← Nível 3
├── hooks/
│   ├── useCart.ts            ← Nível 3
│   └── useFavorites.ts      ← Nível 3
├── stories/                  ← Storybook
└── App.tsx                   ← Página demo
```

**Padrão de cada componente:**
- `ComponentName.tsx` — o componente em si
- `ComponentName.css` — estilos isolados
- `index.ts` — barrel export (facilita o import)

O barrel export permite importar assim:
```tsx
// Sem barrel export:
import { Button } from "./components/Button/Button";

// Com barrel export (index.ts):
import { Button } from "./components/Button";
```

---

## Nível 1 — Componentes Básicos

### Conceitos: Props, children, tipagem com TypeScript

### Button — Props simples

```tsx
// Definindo a interface (contrato do componente)
interface ButtonProps {
  children: React.ReactNode;  // o que vai dentro do botão
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

// O componente recebe props e renderiza
function Button({ children, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button className={`btn btn--${variant} btn--${size}`} {...props}>
      {children}
    </button>
  );
}
```

**O que aprender aqui:**
- `interface` define quais props o componente aceita (o **contrato**)
- `children` é uma prop especial — é o que fica **entre** as tags do componente
- Valores default com `= "primary"` definem o comportamento padrão
- `...props` repassa qualquer prop HTML nativa (onClick, disabled, etc.)

**Uso:**
```tsx
<Button variant="primary" size="lg" onClick={() => alert("Clicou!")}>
  Clique aqui
</Button>
```

---

### Card — children como composição

```tsx
interface CardProps {
  children: React.ReactNode;
  title?: string;
}

function Card({ children, title }: CardProps) {
  return (
    <div className="card">
      {title && <h3 className="card__title">{title}</h3>}
      <div className="card__body">{children}</div>
    </div>
  );
}
```

**O que aprender aqui:**
- `children` permite colocar **qualquer coisa** dentro do componente
- O Card não sabe nem se importa com o que tem dentro dele
- Isso é **composição** — o princípio mais importante do React

**Uso:**
```tsx
{/* Card com texto simples */}
<Card title="Bem-vindo">
  <p>Olá mundo!</p>
</Card>

{/* Card com outros componentes dentro */}
<Card title="Ações">
  <Button variant="primary">Salvar</Button>
  <Button variant="danger">Deletar</Button>
</Card>
```

---

## Nível 2 — Intermediário

### Conceitos: CVA (variantes), callback props, renderização de listas

### Alert — Variantes com CVA (class-variance-authority)

**Problema:** Quando um componente tem muitas variações visuais, o código fica cheio de `if/else` ou ternários para montar as classes CSS.

**Solução:** CVA (class-variance-authority) organiza as variantes de forma declarativa.

```tsx
import { cva, type VariantProps } from "class-variance-authority";

// Definindo as variantes com CVA
const alertVariants = cva(
  "alert",  // classe base (sempre aplicada)
  {
    variants: {
      type: {
        success: "alert--success",   // fundo verde
        error: "alert--error",       // fundo vermelho
        warning: "alert--warning",   // fundo amarelo
        info: "alert--info",         // fundo azul
      },
    },
    defaultVariants: {
      type: "info",  // se não passar type, usa "info"
    },
  }
);

// VariantProps extrai os tipos automaticamente da config do CVA
interface AlertProps extends VariantProps<typeof alertVariants> {
  title: string;
  children: React.ReactNode;
  dismissible?: boolean;
}

function Alert({ title, children, type, dismissible }: AlertProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    // alertVariants({ type }) retorna: "alert alert--success" (por exemplo)
    <div className={alertVariants({ type })}>
      <strong>{title}</strong>
      <p>{children}</p>
      {dismissible && (
        <button onClick={() => setVisible(false)}>✕</button>
      )}
    </div>
  );
}
```

**O que aprender aqui:**
- `cva()` recebe a classe base e um objeto de variantes
- `VariantProps<typeof alertVariants>` gera os tipos automaticamente
- `alertVariants({ type: "success" })` retorna `"alert alert--success"`
- O componente ganha **estado interno** com `useState` (para o dismiss)

**Uso:**
```tsx
<Alert type="success" title="Sucesso!">Cadastro realizado.</Alert>
<Alert type="error" title="Erro!" dismissible>Falha ao salvar.</Alert>
```

---

### ProductCard — Callback Props e Listas

**Callback props** são funções passadas como props que o componente filho chama quando algo acontece. O filho **avisa** o pai, e o pai **decide** o que fazer.

```tsx
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;   // callback
  onFavorite: (product: Product) => void;    // callback
  isFavorited?: boolean;
}

function ProductCard({ product, onAddToCart, onFavorite, isFavorited }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>R$ {product.price.toFixed(2)}</p>

      {/* Quando clica, chama a função que o PAI passou */}
      <Button onClick={() => onAddToCart(product)}>
        Adicionar ao Carrinho
      </Button>

      <button onClick={() => onFavorite(product)}>
        {isFavorited ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
```

**Renderização de listas com `.map()`:**

```tsx
function ProductList({ products, onAddToCart, onFavorite, favorites }: ProductListProps) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}         // key é obrigatória em listas!
          product={product}
          onAddToCart={onAddToCart}
          onFavorite={onFavorite}
          isFavorited={favorites.includes(product.id)}
        />
      ))}
    </div>
  );
}
```

**O que aprender aqui:**
- **Callback props:** o filho não gerencia estado, ele **avisa** o pai
- **Reuso:** ProductCard reutiliza o componente `<Button>` que já criamos
- **`.map()`** transforma um array de dados em um array de componentes
- **`key`** é obrigatória — o React usa para saber qual item mudou
- **Separação de responsabilidades:** `ProductCard` renderiza UM produto, `ProductList` renderiza VÁRIOS

**Uso:**
```tsx
<ProductList
  products={produtos}
  favorites={favoritos}
  onAddToCart={(produto) => carrinho.adicionar(produto)}
  onFavorite={(produto) => toggleFavorito(produto.id)}
/>
```

---

## Nível 3 — Avançado

### Conceitos: Compound Components, Context API, Custom Hooks

### Custom Hooks — Lógica reutilizável

Um custom hook é uma **função que começa com `use`** e pode usar outros hooks do React. Serve para **extrair e reutilizar lógica** que não é visual.

```tsx
// hooks/useCart.ts
function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        // Se já existe, incrementa quantidade
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Se não existe, adiciona novo item
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  // Valores calculados (derivados do estado)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Retorna estado + ações + valores calculados
  return { items, addItem, removeItem, totalItems, totalPrice };
}
```

**O que aprender aqui:**
- Hooks customizados começam com `use` (convenção obrigatória)
- Encapsulam **lógica de estado** que pode ser reusada em qualquer componente
- `useCallback` evita recriação desnecessária de funções
- Valores derivados (`totalItems`, `totalPrice`) são calculados a cada render

**Uso:**
```tsx
function MinhaLoja() {
  const cart = useCart();

  return (
    <div>
      <p>Itens no carrinho: {cart.totalItems}</p>
      <p>Total: R$ {cart.totalPrice.toFixed(2)}</p>
      <button onClick={() => cart.addItem(produto)}>Adicionar</button>
    </div>
  );
}
```

**Outro exemplo — `useFavorites`:**
```tsx
function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((fav) => fav !== id)   // remove se já existe
        : [...prev, id]                       // adiciona se não existe
    );
  }, []);

  return { favorites, toggleFavorite };
}
```

Este hook é **genérico** — funciona para favoritar produtos, posts, músicas, qualquer coisa que tenha um ID numérico.

---

### Tabs — Compound Components com Context API

**Problema:** Às vezes um componente precisa de vários "pedaços" que compartilham estado entre si, mas sem o pai precisar gerenciar tudo manualmente.

**Solução:** Compound Components — sub-componentes que se comunicam via Context.

```
Comparação:

❌ API "config object" (tudo por props):
<Tabs
  tabs={[
    { label: "Aba 1", content: <div>Conteúdo 1</div> },
    { label: "Aba 2", content: <div>Conteúdo 2</div> },
  ]}
/>

✅ API "compound" (composição):
<Tabs defaultTab="aba1">
  <TabList>
    <Tab value="aba1">Aba 1</Tab>
    <Tab value="aba2">Aba 2</Tab>
  </TabList>
  <TabPanel value="aba1">Conteúdo 1</TabPanel>
  <TabPanel value="aba2">Conteúdo 2</TabPanel>
</Tabs>
```

**Como funciona por dentro:**

```tsx
// 1. Criar o Context
interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}
const TabsContext = createContext<TabsContextType | null>(null);

// 2. Hook para consumir o context (com validação)
function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tab components devem ser usados dentro de <Tabs>");
  }
  return context;
}

// 3. Componente raiz — Provider do context
function Tabs({ defaultTab, children }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
}

// 4. Sub-componente Tab — consome o context
function Tab({ value, children }: TabProps) {
  const { activeTab, setActiveTab } = useTabsContext();

  return (
    <button
      className={activeTab === value ? "tab--active" : ""}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

// 5. Sub-componente TabPanel — consome o context
function TabPanel({ value, children }: TabPanelProps) {
  const { activeTab } = useTabsContext();
  if (activeTab !== value) return null;
  return <div>{children}</div>;
}
```

**O que aprender aqui:**
- `createContext` cria um "canal" de comunicação entre componentes
- O componente raiz (`Tabs`) é o **Provider** — fornece o estado
- Os sub-componentes (`Tab`, `TabPanel`) são **Consumers** — leem o estado
- Não precisa de prop drilling — o Context "atravessa" a árvore
- Se usar fora do Provider, o `throw new Error` avisa o desenvolvedor

---

## Storybook — Documentação viva dos componentes

### O que é?

Storybook é uma ferramenta que permite **desenvolver e documentar componentes isoladamente**, fora da aplicação. Cada "story" é um estado diferente do componente.

### Como rodar

```bash
npm run storybook
```

Abre no navegador em `http://localhost:6006`.

### Anatomia de uma Story

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../components/Button";

// Meta — configuração geral do componente no Storybook
const meta: Meta<typeof Button> = {
  title: "Nível 1 - Básico/Button",   // onde aparece no sidebar
  component: Button,                    // qual componente documentar
  tags: ["autodocs"],                   // gera documentação automática
  argTypes: {                           // controles interativos
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "danger"],
    },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

// Cada export é uma "story" (um estado do componente)
export const Primary: Story = {
  args: {
    children: "Botão Primary",
    variant: "primary",
  },
};

export const Loading: Story = {
  args: {
    children: "Salvando...",
    loading: true,
  },
};

// Story com render customizado (quando precisa de lógica)
export const TodasVariantes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};
```

**O que aprender aqui:**
- `Meta` configura como o componente aparece no Storybook
- `title` define a posição no sidebar (usa `/` para criar grupos)
- `tags: ["autodocs"]` gera uma página de documentação automaticamente
- `argTypes` cria controles interativos (dropdowns, checkboxes, etc.)
- Cada `export` é uma story — um exemplo de uso do componente
- `args` define as props que a story usa
- `render` permite criar stories mais complexas com JSX customizado

### Stories deste projeto

| Story | Componente | O que demonstra |
|-------|-----------|----------------|
| Nível 1 - Básico/Button | Button | Variantes, tamanhos, loading, disabled |
| Nível 1 - Básico/Card | Card | Com título, sem título, conteúdo rico, composição |
| Nível 2 - Intermediário/Alert | Alert | Todos os tipos, dismissible |
| Nível 2 - Intermediário/ProductCard | ProductCard | Card único, favorito, sem estoque, lista interativa |
| Nível 3 - Avançado/Tabs | Tabs | Uso básico, composição com outros componentes |

---

## Resumo dos Patterns

| Pattern | Onde no projeto | Quando usar |
|---------|----------------|-------------|
| **Props simples** | Button, Card | Configurar aparência/comportamento |
| **children** | Card, Tabs | Componente "container" que aceita qualquer conteúdo |
| **CVA (variantes)** | Button, Alert | Componente com múltiplas variações visuais |
| **Callback props** | ProductCard | Filho precisa avisar o pai que algo aconteceu |
| **Renderização de listas** | ProductList | Transformar array de dados em componentes |
| **Custom Hooks** | useCart, useFavorites | Extrair e reutilizar lógica de estado |
| **Compound Components** | Tabs | Sub-componentes que compartilham estado via Context |
| **Barrel exports** | index.ts de cada componente | Simplificar imports |

---

## Como rodar o projeto

```bash
# Instalar dependências
npm install

# Rodar a aplicação demo (mostra tudo junto)
npm run dev

# Rodar o Storybook (componentes isolados)
npm run storybook
```

---

## Exercício sugerido

Criar um componente `Modal` que:

1. **(Nível 1)** Aceite `title`, `children` e `isOpen` como props
2. **(Nível 2)** Tenha variantes de tamanho (sm, md, lg) com CVA
3. **(Nível 2)** Receba `onClose` como callback prop
4. **(Nível 3)** Extraia a lógica de abrir/fechar em um hook `useModal()`
5. **(Storybook)** Crie stories mostrando cada variação
