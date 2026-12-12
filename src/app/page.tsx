import { ArrowRight, Leaf, MapPin, Sprout } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/components/product-card";

const products = [
  {
    name: "Woodland Garden Pair",
    type: "Handmade terrarium pair",
    image: "/images/terrarium-woodland-garden.webp",
    imageAlt: "Two planted terrariums with cork tops on a rustic wood slice",
    tag: "Made with care",
  },
  {
    name: "Botanical Pair",
    type: "Handmade terrarium pair",
    image: "/images/terrarium-botanical-pair.webp",
    imageAlt: "Two glass botanical terrariums with cork lids and colourful plants",
  },
  {
    name: "Gingerbread Lantern",
    type: "Lantern terrarium",
    image: "/images/terrarium-gingerbread-lantern.webp",
    imageAlt: "A glowing black lantern terrarium with a miniature gingerbread house",
    tag: "A little story inside",
  },
  {
    name: "Miniature Forest Pair",
    type: "Handmade terrarium pair",
    image: "/images/terrarium-miniature-forest.webp",
    imageAlt: "Two miniature forest terrariums with moss, stones and cork lids",
  },
  {
    name: "Woodland Slab Pair",
    type: "Handmade terrarium pair",
    image: "/images/terrarium-woodland-slab.webp",
    imageAlt: "Two planted terrariums arranged on a natural woodland slab",
  },
  {
    name: "Warm Botanical Pair",
    type: "Handmade terrarium pair",
    image: "/images/terrarium-warm-light.webp",
    imageAlt: "Two glass terrariums with cork lids in warm botanical light",
  },
];

const email = "mailto:thebloomhaven2026@gmail.com";

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span /> A SMALL WORLD OF GREEN</p>
          <h1>Bring a little<br /><em>nature</em> home.</h1>
          <p className="hero-description">
            Thoughtfully made terrariums and botanical pieces to bring calm, character and a touch of the outdoors into your everyday.
          </p>
          <div className="hero-buttons">
            <a className="button button-dark" href="#shop">Explore the designs <ArrowRight size={16} /></a>
            <a className="text-link" href="#contact">Ask about local delivery</a>
          </div>
          <div className="hero-note">
            <span className="note-icon"><Sprout size={18} /></span>
            <span>Made with care<br /><strong>Rooted in nature</strong></span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Handmade terrariums arranged on a woodland slab" />
          <div className="hero-caption"><span>THE ART OF BOTANICAL LIVING</span><span>01 / 06</span></div>
          <div className="round-stamp"><span>GROWN WITH CARE</span><Leaf size={23} /><span>MADE TO LAST</span></div>
        </div>
      </section>

      <section className="intro-strip">
        <div><span className="eyebrow">A MORE NATURAL EVERYDAY</span><p>Small spaces. Living stories. <em>Endless growth.</em></p></div>
        <span className="intro-mark" aria-hidden="true">✳</span>
      </section>

      <section className="shop-section section-wrap" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow">MADE IN LIMERICK</p><h2>Explore our <em>terrariums</em></h2></div>
          <p className="catalog-intro">Each piece is its own little landscape. Ask us about current availability, price, dimensions and plant details.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.name} product={product} />)}
        </div>
        <p className="price-note">Prices and availability vary by design. We’ll confirm details with you before you decide.</p>
      </section>

      <section className="feature-section" id="story">
        <div className="feature-image" role="img" aria-label="A glowing lantern terrarium with a miniature woodland scene" />
        <div className="feature-copy">
          <p className="eyebrow">MADE FOR THE CURIOUS</p>
          <h2>A little world<br />of your <em>own.</em></h2>
          <p>There is something special about creating a small living landscape with your own hands. Tell us what you have in mind and ask about custom designs or terrarium kits.</p>
          <a className="button button-outline" href={email + "?subject=" + encodeURIComponent("Terrarium design enquiry")}>Ask about a custom design <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading centered"><div><p className="eyebrow">THE BLOOM HAVEN WAY</p><h2>Thoughtful by <em>nature.</em></h2></div></div>
        <div className="values-grid">
          <article><span><Leaf /></span><h3>Made with care</h3><p>Every botanical creation is thoughtfully put together, with an eye for the little details.</p></article>
          <article><span><Sprout /></span><h3>Made to inspire</h3><p>Simple ways to bring a little more green, calm and creativity into your space.</p></article>
          <article><span><MapPin /></span><h3>Rooted in Limerick</h3><p>Ask us to confirm local delivery or collection options, timing and cost for your area.</p></article>
        </div>
      </section>

      <section className="care-section section-wrap" id="care">
        <div className="care-card">
          <div className="care-image" role="img" aria-label="A pair of miniature forest terrariums" />
          <div className="care-copy">
            <p className="eyebrow">A LIVING LITTLE WORLD</p>
            <h2>Care that suits <em>your</em> terrarium.</h2>
            <p>Plant choices and care needs can vary. Ask us for the care notes, dimensions and materials for the specific design you’re interested in.</p>
            <a className="text-link" href={email + "?subject=" + encodeURIComponent("Terrarium care and product details")}>Ask us a question <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="newsletter" id="contact">
        <p className="eyebrow">SAY HELLO</p>
        <h2>Find your little<br /><em>green escape.</em></h2>
        <p>Ask about current designs, prices and availability. For Limerick delivery or collection, we’ll confirm the area, timing and cost with you.</p>
        <div className="contact-actions">
          <a className="button button-light" href={email + "?subject=" + encodeURIComponent("Terrarium enquiry")}>Email the studio <ArrowRight size={16} /></a>
          <a className="button button-outline contact-outline" href="https://www.instagram.com/thebloomhaven.ie/" target="_blank" rel="noreferrer">Message us on Instagram</a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><a className="footer-wordmark" href="#top" aria-label="The Bloom Haven home"><Sprout size={19} aria-hidden="true" /><strong>THE BLOOM HAVEN</strong><span>BOTANICAL LIVING</span></a><p>Bring a little nature into your everyday.</p></div>
        <div className="footer-links">
          <div><span className="eyebrow">EXPLORE</span><a href="#shop">Terrariums</a><a href="#story">Our story</a><a href="#care">Terrarium care</a></div>
          <div><span className="eyebrow">SAY HELLO</span><a href="https://www.instagram.com/thebloomhaven.ie/" target="_blank" rel="noreferrer">Instagram</a><a href={email}>Email us</a><span>Limerick, Ireland</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} The Bloom Haven. All rights reserved.</span><span>BOTANICAL LIVING · LIMERICK, IRELAND</span></div>
      </footer>
    </main>
  );
}
