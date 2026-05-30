"use client"

import { useEffect, useState } from "react"
import type { CSSProperties } from "react"

const orderUrl =
  "https://wa.me/16463302590?text=Hi%20Colo!%20I%27d%20like%20to%20order%20a%20custom%20cake%20%F0%9F%8E%82"
const contactUrl =
  "https://wa.me/16463302590?text=Hi%20Colo!%20I%20have%20a%20question%20%F0%9F%8E%82"

const navItems = ["story", "specialties", "order", "gallery"]

const products = [
  {
    title: "Tres Leches cake",
    category: "Custom Cakes",
    image: "/assets/tres-leches.png",
    description:
      "Tres leches cake Sponge cake soaked in 3 types of milk and covered with whipped cream",
    price: "From $9.00",
  },
  {
    title: "Alfajores con dulce de leche",
    category: "Cupcakes & treats",
    image: "/assets/alfajores.png",
    description:
      "ALFAJORES Cookies made with corn starch filled with dulce de leche and covered in shredded coconut.",
    price: "From $8.00",
  },
  {
    title: "Arepas",
    category: "Handmade specials",
    image: "/assets/arepas.png",
    description: "Low-salt precooked corn cakes filled with cheese",
    price: "From $3.00",
  },
]

const categories = [
  "Birthday Cakes",
  "Kids Cakes",
  "Cupcakes",
  "Sheet Cakes",
  "Chocolate Strawberries",
  "Special Events",
]

const gallery = [
  "/assets/tres-leches.png",
  "/assets/alfajores-detail.jpg",
  "/assets/arepas.png",
  "/assets/alfajores.png",
  "/logo.png",
]

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="site-shell">
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <a href="#top" className="brand-lockup" aria-label="Baked by Colo home">
          <img src="/logo.png" alt="Baked by Colo logo" />
          <span>Baked by Colo</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`}>
              {item}
            </a>
          ))}
          <a href={orderUrl} target="_blank" rel="noreferrer">
            order
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-drawer ${menuOpen ? "mobile-drawer--open" : ""}`}
      >
        {navItems.map((item) => (
          <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>
            {item}
          </a>
        ))}
        <a href={orderUrl} target="_blank" rel="noreferrer">
          order online
        </a>
      </div>

      <main id="top">
        <section className="hero section-reveal">
          <div className="hero-copy">
            <p className="eyebrow">Handmade in Sunnyside, Queens NYC</p>
            <h1>Baked by Colo</h1>
            <p className="hero-tagline">
              Order custom cakes, cupcakes & chocolate strawberries online.
              Handmade in Sunnyside, Queens NYC. Pickup & delivery available.
            </p>
            <a className="text-cta" href={orderUrl} target="_blank" rel="noreferrer">
              Order custom cake
            </a>
          </div>

          <div className="hero-photo" aria-label="Tres Leches cake by Baked by Colo">
            <img src="/assets/tres-leches.png" alt="Tres Leches cake" />
          </div>

          <div className="hero-orbit">
            <img src="/assets/mascot.png" alt="" aria-hidden="true" />
            <span>pickup & delivery</span>
          </div>
        </section>

        <section className="marquee" aria-label="Baked by Colo specialties">
          <div className="marquee-track">
            {[...Array(2)].map((_, group) => (
              <div className="marquee-group" key={group}>
                {[
                  "Baked by Colo",
                  "Custom Cakes",
                  "Cupcakes",
                  "Chocolate Strawberries",
                  "Pickup & Delivery",
                ].map((item) => (
                  <span key={`${group}-${item}`}>{item}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="story" className="story section-reveal">
          <div className="story-quote">
            <img src="/logo.png" alt="" aria-hidden="true" />
            <p>Handmade with love in Sunnyside, Queens</p>
          </div>
          <div className="story-copy">
            <p className="eyebrow">Founded by Colo</p>
            <h2>Custom handmade cakes, cupcakes & chocolate strawberries in Sunnyside, Queens NYC.</h2>
            <p>
              Baked by Colo is a neighborhood bakery for custom cakes and treats,
              with online ordering available anytime and pickup by appointment.
              The original shop catalog serves Queens, Brooklyn, Manhattan, and
              New York City with birthday cakes, kids cakes, cupcakes, sheet
              cakes, chocolate strawberries, and special events.
            </p>
          </div>
        </section>

        <section id="specialties" className="specialties">
          <div className="section-heading section-reveal">
            <p className="eyebrow">Specialties</p>
            <h2>Made-to-order sweets with a little Queens confidence.</h2>
          </div>

          <div className="product-stack">
            {products.map((product, index) => (
              <article
                className="product-tile section-reveal"
                style={{ "--tilt": `${index % 2 === 0 ? -2 : 2}deg` } as CSSProperties}
                key={product.title}
              >
                <img src={product.image} alt={product.title} />
                <div className="product-overlay">
                  <p>{product.category}</p>
                  <h3>{product.title}</h3>
                  <span>{product.description}</span>
                  <a href={orderUrl} target="_blank" rel="noreferrer">
                    Order
                  </a>
                </div>
                <strong>{product.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="order" className="steps section-reveal">
          <p className="eyebrow">How to order</p>
          <div className="steps-row">
            {[
              ["01", "Choose your treat", "Birthday cakes, kids cakes, cupcakes, sheet cakes, chocolate strawberries, or special events."],
              ["02", "Place your order online", "Order online anytime or message Colo directly for a custom cake."],
              ["03", "Set the details", "Custom-made in Queens, NY with pickup by appointment."],
              ["04", "Pick up or get it delivered", "Pickup & delivery available across Sunnyside, Queens NYC."],
            ].map(([number, title, text]) => (
              <article className="step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="gallery">
          <div className="section-heading section-reveal">
            <p className="eyebrow">Fresh out the oven</p>
            <h2>Product photos from the Baked by Colo shop.</h2>
            <a href="https://instagram.com/baked_by_colo" target="_blank" rel="noreferrer">
              @baked_by_colo
            </a>
          </div>
          <div className="gallery-wall">
            {gallery.map((src, index) => (
              <img
                className="section-reveal"
                key={src}
                src={src}
                alt={index === 4 ? "Baked by Colo logo" : "Baked by Colo product"}
              />
            ))}
          </div>
        </section>

        <section className="reviews section-reveal" aria-label="Brand highlights">
          <p className="eyebrow">From the menu</p>
          <blockquote>
            “Custom birthday cakes handmade in Queens, NY. From elegant designs
            to fun themes — order yours today.”
          </blockquote>
          <p className="review-name">Baked by Colo product catalog</p>
          <div className="review-row">
            <span>Adorable themed cakes for kids parties.</span>
            <span>Delicious custom cupcakes for any occasion.</span>
            <span>Hand-dipped chocolate covered strawberries.</span>
          </div>
        </section>

        <section className="cta-section section-reveal">
          <div>
            <p className="eyebrow">Sunnyside, Queens, NYC</p>
            <h2>Ready to order something sweet?</h2>
            <p>Pickup & delivery available. Order online anytime.</p>
          </div>
          <div className="cta-actions">
            <a href={orderUrl} target="_blank" rel="noreferrer">
              Order Online
            </a>
            <a href={contactUrl} target="_blank" rel="noreferrer">
              Contact Us
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a href="#top" className="footer-logo">
            <img src="/logo.png" alt="Baked by Colo logo" />
          </a>
          <nav aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`}>
                {item}
              </a>
            ))}
          </nav>
          <div className="socials">
            <a href="https://instagram.com/baked_by_colo" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://tiktok.com/@baked_by_colo" target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
        <p>Handmade in Queens, NYC - © {new Date().getFullYear()} Baked by Colo</p>
      </footer>
    </div>
  )
}
