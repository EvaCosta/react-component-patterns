import { Button } from "../Button";
import "./ProductCard.css";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
}

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onFavorite: (product: Product) => void;
  isFavorited?: boolean;
}

export function ProductCard({ product, onAddToCart, onFavorite, isFavorited = false }: ProductCardProps) {
  return (
    <div className={`product-card ${!product.inStock ? "product-card--out" : ""}`}>
      <div className="product-card__image">{product.image}</div>
      <div className="product-card__info">
        <h4 className="product-card__name">{product.name}</h4>
        <p className="product-card__desc">{product.description}</p>
        <p className="product-card__price">R$ {product.price.toFixed(2)}</p>
      </div>
      <div className="product-card__actions">
        <Button variant="primary" size="sm" disabled={!product.inStock} onClick={() => onAddToCart(product)}>
          {product.inStock ? "Adicionar" : "Sem estoque"}
        </Button>
        <button className="product-card__fav" onClick={() => onFavorite(product)}>
          {isFavorited ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}

export interface ProductListProps {
  products: Product[];
  favorites: number[];
  onAddToCart: (product: Product) => void;
  onFavorite: (product: Product) => void;
}

export function ProductList({ products, favorites, onAddToCart, onFavorite }: ProductListProps) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onFavorite={onFavorite}
          isFavorited={favorites.includes(product.id)}
        />
      ))}
    </div>
  );
}
