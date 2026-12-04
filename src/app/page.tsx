import { ArrowRight, Leaf, MapPin, Sprout, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";

const products = [
  { name: "The Woodland", type: "Handmade terrarium", price: "From €—", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85", tag: "Bestseller" },
  { name: "Create Your Own", type: "DIY terrarium kit", price: "From €—", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=85", tag: "Make it yours" },
  { name: "Little Green Things", type: "Indoor plants", price: "Coming soon", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=85" },
];

export default function Home() {
  return <main id="top">
    <SiteHeader />
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span/> A SMALL WORLD OF GREEN</p>
        <h1>Bring a little<br/><em>nature</em> home.</h1>
        <p className="hero-description">Thoughtfully made terrariums and botanical pieces to bring calm, character and a touch of the outdoors into your everyday.</p>
        <div className="hero-buttons"><a className="button button-dark" href="#shop">Explore the collection <ArrowRight size={16}/></a><a className="text-link" href="#story">Discover our story</a></div>
        <div className="hero-note"><span className="note-icon"><Sprout size={18}/></span><span>Made with care<br/><strong>Rooted in nature</strong></span></div>
      </div>
      <div className="hero-visual"><div className="hero-photo"/><div className="hero-caption"><span>THE ART OF BOTANICAL LIVING</span><span>01 / 03</span></div><div className="round-stamp"><span>GROWN WITH CARE</span><Leaf size={23}/><span>MADE TO LAST</span></div></div>
    </section>

    <section className="intro-strip"><div><span className="eyebrow">A MORE NATURAL EVERYDAY</span><p>Small spaces. Living stories. <em>Endless growth.</em></p></div><span className="intro-mark">✳</span></section>

    <section className="shop-section section-wrap" id="shop">
      <div className="section-heading"><div><p className="eyebrow">A LITTLE SOMETHING GREEN</p><h2>Explore our <em>collection</em></h2></div><a className="text-link" href="#contact">View all products <ArrowRight size={16}/></a></div>
      <div className="product-grid">{products.map((product) => <ProductCard key={product.name} product={product}/>)}</div>
      <p className="price-note">Product prices and availability will be added before the shop opens.</p>
    </section>

    <section className="feature-section" id="story"><div className="feature-image"/><div className="feature-copy"><p className="eyebrow">MADE FOR THE CURIOUS</p><h2>A little world<br/>of your <em>own.</em></h2><p>There is something special about creating a small living landscape with your own hands. Our DIY terrarium kits bring the joy of making and the beauty of nature together.</p><a className="button button-outline" href="#contact">Discover DIY kits <ArrowRight size={16}/></a></div></section>

    <section className="values-section"><div className="section-heading centered"><div><p className="eyebrow">THE BLOOM HAVEN WAY</p><h2>Thoughtful by <em>nature.</em></h2></div></div><div className="values-grid"><article><span><Leaf/></span><h3>Made with care</h3><p>Every botanical creation is thoughtfully put together, with an eye for the little details.</p></article><article><span><Sparkles/></span><h3>Made to inspire</h3><p>Simple ways to bring a little more green, calm and creativity into your space.</p></article><article><span><MapPin/></span><h3>Rooted in Limerick</h3><p>A local botanical brand, with local delivery and collection planned for Limerick.</p></article></div></section>

    <section className="journal-section section-wrap" id="journal"><div className="journal-card"><div><p className="eyebrow">NOTES FROM THE GREENHOUSE</p><h2>Grow your<br/><em>curiosity.</em></h2><p>Ideas, inspiration and simple guides for a greener everyday.</p><a className="text-link" href="#contact">Explore the plant journal <ArrowRight size={16}/></a></div><div className="journal-image"/></div></section>

    <section className="newsletter" id="contact"><p className="eyebrow">LET'S KEEP IN TOUCH</p><h2>A little green in<br/><em>your inbox.</em></h2><p>Follow our botanical journey and be the first to hear about new creations.</p><a className="button button-light" href="https://www.instagram.com/thebloomhaven.ie/" target="_blank" rel="noreferrer">Follow along on Instagram <ArrowRight size={16}/></a></section>

    <footer className="site-footer"><div className="footer-brand"><a href="#top" aria-label="The Bloom Haven home"><img src="/logo/brand-logo.png" alt="The Bloom Haven — Botanical Living" /></a><p>Bring a little nature into your everyday.</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#journal">Plant journal</a></div><div><span className="eyebrow">SAY HELLO</span><a href="https://www.instagram.com/thebloomhaven.ie/">Instagram</a><a href="mailto:thebloomhaven2026@gmail.com">Email us</a><span>Limerick, Ireland</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Bloom Haven. All rights reserved.</span><span>BOTANICAL LIVING · LIMERICK, IRELAND</span></div></footer>
  </main>;
}
