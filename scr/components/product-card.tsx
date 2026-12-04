import { ArrowUpRight } from "lucide-react";

type Product = { name: string; type: string; price: string; image: string; tag?: string };
export function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <a className="product-image" href="#contact" style={{ backgroundImage: `url('${product.image}')` }} aria-label={`Discover ${product.name}`}>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <span className="product-quick"><ArrowUpRight size={18}/></span>
    </a>
    <div className="product-meta"><div><p className="eyebrow">{product.type}</p><h3>{product.name}</h3></div><p className="price">{product.price}</p></div>
  </article>;
}
