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

const steps = [
  [
    "01",
    "Choose your treat",
    "Birthday cakes, kids cakes, cupcakes, sheet cakes, chocolate strawberries, or special events.",
  ],
  [
    "02",
    "Place your order online",
    "Order online anytime or message Colo directly for a custom cake.",
  ],
  ["03", "Set the details", "Custom-made in Queens, NY with pickup by appointment."],
  [
    "04",
    "Pick up or get it delivered",
    "Pickup & delivery available across Sunnyside, Queens NYC.",
  ],
]

const gallery = [
  {
    src: "/assets/tres-leches.png",
    alt: "Tres leches cake with whipped cream from Baked by Colo",
  },
  {
    src: "/assets/alfajores-detail.jpg",
    alt: "Close-up of alfajores filled with dulce de leche",
  },
  {
    src: "/assets/arepas.png",
    alt: "Handmade cheese arepas from Baked by Colo",
  },
  {
    src: "/assets/alfajores.png",
    alt: "Stack of alfajores covered with shredded coconut",
  },
  {
    src: "/assets/tres-leches.png",
    alt: "Custom tres leches cake by Baked by Colo",
  },
  {
    src: "/assets/arepas.png",
    alt: "Golden handmade arepas filled with cheese",
  },
]

const tickerItems = [
  "Custom Cakes",
  "Cupcakes",
  "Alfajores",
  "Arepas",
  "Chocolate Strawberries",
  "Pickup & Delivery",
]

function wordSpans(text: string) {
  return text.split(" ").map((word, index) => (
    <span className="hero-word" style={{ "--word-index": index } as CSSProperties} key={word}>
      {word}
    </span>
  ))
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener("scroll", onScroll)

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".section-reveal")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    )

    revealItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle("menu-lock", menuOpen)
  }, [menuOpen])

  const mobileLinkTabIndex = menuOpen ? 0 : -1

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
          <a className="nav-order" href={orderUrl} target="_blank" rel="noreferrer">
            Order Online
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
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
        aria-hidden={!menuOpen}
      >
        <a href="#top" tabIndex={mobileLinkTabIndex} onClick={() => setMenuOpen(false)}>
          home
        </a>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            tabIndex={mobileLinkTabIndex}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
        <a href={orderUrl} target="_blank" rel="noreferrer" tabIndex={mobileLinkTabIndex}>
          Order Online
        </a>
      </div>

      <main id="top">
        <section className="hero" aria-label="Baked by Colo intro">
          <div className="hero-copy">
            <p className="hand-label">handmade in Queens</p>
            <h1 aria-label="Handmade in Sunnyside, Queens.">
              <span className="hero-line">{wordSpans("Handmade in")}</span>
              <span className="hero-line">
                {wordSpans("Sunnyside,")}
                <span className="queens-word">
                  <span className="hero-word" style={{ "--word-index": 3 } as CSSProperties}>
                    Queens.
                  </span>
                  <svg viewBox="0 0 270 26" aria-hidden="true">
                    <path d="M7 17C49 4 88 24 132 13C174 3 216 6 263 14" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="hero-tagline">
              Custom cakes, cupcakes & chocolate strawberries - order anytime on WhatsApp.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={orderUrl} target="_blank" rel="noreferrer">
                Order on WhatsApp 🎂
              </a>
              <a className="hero-link" href="#specialties">
                See what we make <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <p className="cake-note">fresh to order ✦</p>
            <img
              className="hero-photo"
              src="/assets/tres-leches.png"
              alt="Tres leches cake by Baked by Colo"
            />
          </div>
        </section>

        <section className="marquee" aria-label="Baked by Colo specialties">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {tickerItems.map((item) => (
                  <span key={`${group}-${item}`}>{item}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="story" className="story section-reveal">
          <div className="story-copy">
            <p className="hand-label">founded by Colo</p>
            <h2>About Colo</h2>
            <p>
              Baked by Colo is my neighborhood bakery for custom cakes and treats,
              handmade in Sunnyside for birthdays, kids parties, family tables, and
              the sweet moments that deserve something real. I make tres leches
              cakes, cupcakes, alfajores, chocolate strawberries, arepas, and
              special event orders for Queens, Brooklyn, Manhattan, and New York City.
            </p>
            <p>
              Everything is made to order, picked up by appointment, and handled
              through WhatsApp so we can get the details right.
            </p>
          </div>

          <div className="mascot-card" aria-label="Baked by Colo mascot">
            <span>made with love</span>
            <img src="/assets/mascot.png" alt="Baked by Colo mascot" loading="lazy" />
          </div>
        </section>

        <section id="specialties" className="specialties">
          <div className="section-heading section-reveal">
            <p className="hand-label">from the menu</p>
            <h2>Made-to-order sweets with a little Queens confidence.</h2>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card section-reveal" key={product.title}>
                <img src={product.image} alt={product.title} loading="lazy" />
                <div className="product-body">
                  <p>{product.category}</p>
                  <h3>{product.title}</h3>
                  <span>{product.description}</span>
                  <strong>{product.price}</strong>
                  <a href={orderUrl} target="_blank" rel="noreferrer">
                    Order on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="order" className="steps section-reveal">
          <div className="section-heading">
            <p className="hand-label">how it works</p>
            <h2>Pick the sweet thing. Colo handles the rest.</h2>
          </div>

          <div className="steps-row">
            {steps.map(([number, title, text]) => (
              <article className="step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="gallery">
          <div className="gallery-wall section-reveal">
            <div className="gallery-title">
              <p>Fresh out the oven</p>
            </div>
            {gallery.map((image, index) => (
              <a
                className="gallery-item"
                href="https://instagram.com/baked_by_colo"
                target="_blank"
                rel="noreferrer"
                key={`${image.src}-${index}`}
              >
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span>@baked_by_colo</span>
              </a>
            ))}
          </div>
          <a
            className="instagram-link"
            href="https://instagram.com/baked_by_colo"
            target="_blank"
            rel="noreferrer"
          >
            Follow us on Instagram @baked_by_colo
          </a>
        </section>

        <section className="cta-section section-reveal">
          <p className="hand-label">Sunnyside, Queens, NYC</p>
          <h2>
            Ready for something <span>sweet?</span>
          </h2>
          <p>Pickup by appointment in Sunnyside, Queens. Delivery available across NYC.</p>
          <div className="cta-actions">
            <a className="button button-primary" href={orderUrl} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
            <a className="button button-secondary" href={contactUrl} target="_blank" rel="noreferrer">
              Ask a question
            </a>
          </div>

          <div className="footer-main">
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
            <p>Handmade in Queens, NYC - © {new Date().getFullYear()} Baked by Colo</p>
          </div>
        </section>
      </main>
    </div>
  )
}
