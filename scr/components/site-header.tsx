import { Menu, Search, ShoppingBag, Instagram } from "lucide-react";

export function SiteHeader() {
  return <>
    <div className="announcement">A little nature, delivered locally in Limerick <span>✳</span> Collection available</div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label="Open menu"><Menu size={21}/></button>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#shop">Shop</a><a href="#story">Our story</a><a href="#journal">Plant journal</a>
      </nav>
      <a className="brand-lockup" href="#top" aria-label="The Bloom Haven home">
        <img src="/logo/brand-logo.png" alt="The Bloom Haven — Botanical Living" />
      </a>
      <div className="header-actions">
        <a className="icon-button search-action" href="#shop" aria-label="Search products"><Search size={20}/></a>
        <a className="icon-button" href="#contact" aria-label="Instagram"><Instagram size={20}/></a>
        <a className="icon-button bag-action" href="#shop" aria-label="Shopping bag"><ShoppingBag size={20}/><span className="bag-count">0</span></a>
      </div>
    </header>
  </>;
}
