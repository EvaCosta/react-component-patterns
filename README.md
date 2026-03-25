# React Component Library

Biblioteca de componentes React construida do zero para estudar **componentizacao**, **reaproveitamento** e **documentacao com Storybook**.

O projeto esta organizado em **3 niveis de complexidade** — cada nivel introduz patterns novos em cima dos anteriores, de modo que voce pode acompanhar a evolucao do basico ao avancado.

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook" alt="Storybook 10" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite" alt="Vite 8" />
  <img src="https://img.shields.io/badge/CVA-0.7-000?logo=npm" alt="CVA" />
</p>

---

## Como rodar

```bash
# 1. Clone o repositorio
git clone https://github.com/evacosta/react-component-patterns.git
cd react-component-patterns

# 2. Instale as dependencias
npm install

# 3. Rode o Storybook (documentacao interativa dos componentes)
npm run storybook
# Abre em http://localhost:6006

# 4. Ou rode a aplicacao demo (todos os componentes juntos)
npm run dev
# Abre em http://localhost:5173
```

> **Requer Node.js 20+** (por causa do Vite 8). Se voce usa nvm: `nvm use 20`

---

## O que e componentizacao?

Componentizacao e a pratica de **dividir a interface em pecas pequenas, independentes e reutilizaveis**. Cada componente tem uma responsabilidade unica.

```
Sem componentizacao:               Com componentizacao:

Um arquivo com 500 linhas,          Cada pedaco e um componente.
tudo misturado. Se precisa          Muda o botao em um lugar,
mudar o botao, mexe no              muda em toda a aplicacao.
arquivo inteiro.                    Reutiliza em qualquer pagina.
```

**Por que fazer isso?**
- **Reutilizacao** — escreve uma vez, usa em qualquer lugar
- **Manutencao** — muda em um lugar, reflete em todos
- **Testabilidade** — testa cada pedaco isolado (e e pra isso que o Storybook serve)
- **Organizacao** — cada arquivo tem uma responsabilidade clara
- **Colaboracao** — cada pessoa pode trabalhar em um componente diferente

---

## Niveis de complexidade

### Nivel 1 — Basico

> **O que voce aprende:** props, children, tipagem TypeScript, composicao

#### Button

O componente mais simples da biblioteca. Recebe props para configurar aparencia e comportamento.

```tsx
// O "contrato" do componente — quais props ele aceita
interface ButtonProps {
  children: React.ReactNode;        // o que vai dentro do botao
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}
```

**Uso:**
```tsx
<Button variant="primary" size="lg" onClick={() => salvar()}>
  Salvar
</Button>

<Button variant="danger" loading>
  Deletando...
</Button>
```

#### Card

Demonstra **composicao** — o Card nao sabe o que tem dentro dele. Ele so fornece o "container", e voce coloca o que quiser via `children`.

```tsx
// Card com texto simples
<Card title="Bem-vindo">
  <p>Ola mundo!</p>
</Card>

// Card com OUTROS COMPONENTES dentro (composicao!)
<Card title="Acoes">
  <Button variant="primary">Salvar</Button>
  <Button variant="danger">Deletar</Button>
</Card>
```

O Card reutiliza o Button, que reutiliza as props... tudo se encaixa.

---

### Nivel 2 — Intermediario

> **O que voce aprende:** CVA (variantes), callback props, renderizacao de listas com `.map()`

#### Alert — Variantes com CVA

**Problema:** quando um componente tem muitas variacoes visuais (success, error, warning, info), o codigo fica cheio de `if/else`.

**Solucao:** CVA (class-variance-authority) organiza tudo de forma declarativa:

```tsx
import { cva } from "class-variance-authority";

// Declara as variantes uma vez
const alertVariants = cva("alert", {
  variants: {
    type: {
      success: "alert--success",   // fundo verde
      error:   "alert--error",     // fundo vermelho
      warning: "alert--warning",   // fundo amarelo
      info:    "alert--info",      // fundo azul
    },
  },
  defaultVariants: { type: "info" },
});

// Uso: alertVariants({ type: "success" }) → "alert alert--success"
```

```tsx
<Alert type="success" title="Sucesso!">Cadastro realizado.</Alert>
<Alert type="error" title="Erro!" dismissible>Falha ao salvar.</Alert>
```

#### ProductCard — Callback Props e Listas

**Callback props** sao funcoes passadas como props. O componente filho **nao gerencia estado** — ele so avisa o pai que algo aconteceu, e o pai decide o que fazer.

```tsx
// O filho recebe a funcao e CHAMA quando o usuario clica
<Button onClick={() => onAddToCart(product)}>
  Adicionar
</Button>

// O pai DECIDE o que fazer quando recebe o aviso
<ProductCard
  product={notebook}
  onAddToCart={(produto) => carrinho.adicionar(produto)}  // pai decide
  onFavorite={(produto) => toggleFavorito(produto.id)}    // pai decide
/>
```

**Listas com `.map()`** — transforma um array de dados em componentes:

```tsx
{products.map((product) => (
  <ProductCard
    key={product.id}        // key e OBRIGATORIA em listas
    product={product}
    onAddToCart={onAddToCart}
    onFavorite={onFavorite}
  />
))}
```

---

### Nivel 3 — Avancado

> **O que voce aprende:** Custom Hooks, Compound Components, Context API

#### Custom Hooks — Logica reutilizavel

Um hook customizado e uma funcao que **encapsula logica de estado**. Diferente de um componente, ele nao renderiza nada — so fornece estado e acoes.

```tsx
function useCart() {
  const [items, setItems] = useState([]);

  const addItem = (product) => { /* logica de adicionar */ };
  const removeItem = (id) => { /* logica de remover */ };

  // Valores calculados (derivados do estado)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { items, addItem, removeItem, totalItems, totalPrice };
}
```

**Qualquer componente** pode usar esse hook:

```tsx
function MinhaLoja() {
  const cart = useCart();                              // usa o hook
  const { favorites, toggleFavorite } = useFavorites(); // usa outro hook

  return (
    <div>
      <p>Itens no carrinho: {cart.totalItems}</p>
      <button onClick={() => cart.addItem(produto)}>Comprar</button>
    </div>
  );
}
```

#### Tabs — Compound Components

**Problema:** as vezes um componente precisa de varios "pedacos" que compartilham estado entre si.

**Solucao:** Compound Components — sub-componentes que se comunicam via Context API, sem o pai precisar gerenciar nada.

```tsx
// API limpa e declarativa
<Tabs defaultTab="aba1">
  <TabList>
    <Tab value="aba1">Perfil</Tab>
    <Tab value="aba2">Config</Tab>
  </TabList>
  <TabPanel value="aba1">Conteudo do perfil</TabPanel>
  <TabPanel value="aba2">Conteudo da config</TabPanel>
</Tabs>
```

Como funciona por dentro:
1. `<Tabs>` cria um Context com o estado `activeTab`
2. `<Tab>` le o context para saber se esta ativo e muda o estado ao clicar
3. `<TabPanel>` le o context para saber se deve renderizar ou nao
4. Nenhum deles precisa receber props do pai — o Context faz a comunicacao

---

## Storybook — documentacao viva

O Storybook permite **ver e interagir com cada componente isoladamente**, sem precisar rodar a aplicacao inteira.

Cada componente tem **stories** — exemplos de uso em diferentes estados:

```
Storybook sidebar:

Introducao              ← pagina de boas-vindas
Nivel 1 — Basico
  ├── Button            ← todas as variantes, tamanhos, estados
  └── Card              ← com titulo, sem titulo, composicao
Nivel 2 — Intermediario
  ├── Alert             ← success, error, warning, info, dismissible
  └── ProductCard       ← default, favoritado, sem estoque, catalogo
Nivel 3 — Avancado
  ├── Tabs              ← basico, composicao cruzada, painel real
  └── Hooks             ← loja completa com carrinho e favoritos
```

Cada story tem **controles interativos** — voce pode mudar as props em tempo real e ver o resultado.

---

## Estrutura do projeto

```
src/
├── components/                    # Todos os componentes
│   ├── Button/
│   │   ├── Button.tsx             # O componente
│   │   ├── Button.css             # Estilos isolados (BEM)
│   │   ├── Button.stories.tsx     # Documentacao Storybook
│   │   └── index.ts               # Barrel export
│   ├── Card/                      # Mesma estrutura
│   ├── Alert/
│   ├── ProductCard/
│   └── Tabs/
├── hooks/                         # Logica reutilizavel
│   ├── useCart.ts                 # Gerenciamento de carrinho
│   └── useFavorites.ts            # Toggle de favoritos
├── stories/
│   ├── Introduction.mdx           # Pagina de boas-vindas do Storybook
│   └── Hooks.stories.tsx          # Demo interativa dos hooks
├── App.tsx                        # Pagina demo (tudo junto)
└── App.css
```

**Porque essa estrutura?**

- Cada componente fica em sua **propria pasta** com tudo que precisa (tsx, css, stories, index)
- O `index.ts` (barrel export) simplifica os imports: `import { Button } from "./components/Button"`
- Stories ficam **junto do componente** — padrao colocated, usado por design systems profissionais
- Hooks ficam separados em `hooks/` porque nao sao componentes visuais

---

## Patterns demonstrados

| Pattern | Onde usar | O que faz |
|---|---|---|
| **Props + Tipagem** | Button | `interface` define o contrato do componente |
| **Children** | Card | Componente aceita qualquer conteudo filho |
| **CVA Variants** | Button, Alert | Organiza multiplas variacoes visuais |
| **Callback Props** | ProductCard | Filho avisa o pai que algo aconteceu |
| **List Rendering** | ProductList | `.map()` transforma array em componentes |
| **Custom Hooks** | useCart, useFavorites | Extrai logica de estado reutilizavel |
| **Compound Components** | Tabs | Sub-componentes compartilham estado via Context |
| **Barrel Exports** | Todos os componentes | `index.ts` simplifica os imports |

---

## Stack tecnica

| Tecnologia | Para que serve |
|---|---|
| **React 19** | Biblioteca para construir interfaces com componentes |
| **TypeScript** | Tipagem estatica — encontra erros antes de rodar |
| **Vite** | Build tool rapido com Hot Module Replacement |
| **Storybook 10** | Documentacao interativa com autodocs e controles |
| **CVA** | Gerencia variantes de CSS de forma declarativa |
| **CSS BEM** | Convencao de nomes que evita conflito de estilos |

## Scripts disponiveis

```bash
npm run dev              # Servidor de desenvolvimento (Vite)
npm run storybook        # Storybook na porta 6006
npm run build            # Build de producao
npm run build-storybook  # Build estatico do Storybook (deploy)
npm run lint             # Verifica codigo com ESLint
```

---

## Licenca

MIT
