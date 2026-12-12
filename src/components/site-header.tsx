"use client";

import { useState } from "react";
import { Instagram, Mail, Menu, Sprout, X } from "lucide-react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="announcement">Handmade in Limerick <span>✳</span> Ask about local delivery and collection</div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      <nav id="main-navigation" className={`desktop-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        <a href="#shop" onClick={closeMenu}>Terrariums</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#care" onClick={closeMenu}>Care</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="brand-lockup" href="#top" aria-label="The Bloom Haven home" onClick={closeMenu}>
        <Sprout className="brand-mark" size={20} aria-hidden="true" />
        <span className="brand-name">THE BLOOM HAVEN</span>
        <span className="brand-subtitle">BOTANICAL LIVING</span>
      </a>
      <div className="header-actions">
        <a className="icon-button" href="https://www.instagram.com/thebloomhaven.ie/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={20}/></a>
        <a className="icon-button" href="mailto:thebloomhaven2026@gmail.com" aria-label="Email The Bloom Haven"><Mail size={20}/></a>
      </div>
    </header>
  </>;
}
