import { ArrowRight } from "lucide-react";

type Product = { name: string; type: string; image: string; imageAlt: string; tag?: string };
export function ProductCard({ product }: { product: Product }) {
  const enquiry = `mailto:thebloomhaven2026@gmail.com?subject=${encodeURIComponent(`Enquiry about ${product.name}`)}`;
  return <article className="product-card">
    <a className="product-image" href={enquiry} aria-label={`Ask about ${product.name}`}>
      <img className="product-photo" src={product.image} alt={product.imageAlt} loading="lazy" />
      {product.tag && <span className="product-tag">{product.tag}</span>}
    </a>
    <div className="product-meta">
      <div><p className="eyebrow">{product.type}</p><h3>{product.name}</h3></div>
      <p className="price">Price on request</p>
    </div>
    <p className="product-detail">Ask us about dimensions, plants, care and availability.</p>
    <a className="button button-outline product-enquire" href={enquiry}>Ask about this design <ArrowRight size={14} /></a>
  </article>;
}
