import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import TrustBanner from "@/components/TrustBanner";

import { fetchProducts } from "@/app/actions";

export default async function Home() {
  const dbProducts = await fetchProducts();
  const activeProducts = dbProducts || [];

  // Featured = first 4 products in current order
  const FEATURED_PRODUCTS = activeProducts.slice(0, 4);

  // New Arrivals = latest 4 products (assuming ID or created_at order)
  const NEW_ARRIVALS = [...activeProducts].reverse().slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="container" style={{ padding: "6rem 0 4rem", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "4rem", alignItems: "center" }}>
        <div>
          <div style={{ backgroundColor: "rgba(20, 184, 166, 0.15)", color: "var(--accent-color)", padding: "0.6rem 1.2rem", borderRadius: "2rem", fontSize: "0.8rem", fontWeight: 800, marginBottom: "2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", letterSpacing: "0.05em" }}>
            <span style={{ fontSize: "1.2rem" }}>🐾</span> NATIONWIDE DELIVERY IN INDONESIA
          </div>
          <h1 style={{ fontSize: "6rem", marginBottom: "2rem", fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
            The Best For Your <br /><span className="text-gradient">Best Friend.</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.4rem", maxWidth: "600px", marginBottom: "3.5rem", lineHeight: 1.5, fontWeight: 400 }}>
            Curated premium pet supplies, delivered with care to every corner of the archipelago. Because they deserve nothing less than the extraordinary.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/shop" className="btn-primary">Explore Collection</Link>
            <Link href="/categories" className="btn-secondary">View Categories</Link>
          </div>
        </div>

        {/* New Branded Hero Image */}
        <div style={{ position: "relative" }}>
          <div className="glass-panel" style={{ width: "100%", height: "650px", borderRadius: "2.5rem", overflow: "hidden", position: "relative", zIndex: 1, border: "2px solid rgba(255,255,255,0.05)" }}>
            <img
              src="/images/hero.png"
              alt="Happy pet hero"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          {/* Design Accents */}
          <div style={{ position: "absolute", bottom: "-2rem", left: "-2rem", width: "200px", height: "200px", background: "var(--accent-color)", filter: "blur(80px)", opacity: 0.2, zIndex: 0 }}></div>
          <div style={{ position: "absolute", top: "2rem", right: "-2rem", padding: "1.5rem 2rem", borderRadius: "1.5rem", zIndex: 5 }} className="glass-panel">
            <p style={{ fontSize: "1.5rem", fontWeight: 800 }}>⭐ 4.9/5</p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 600 }}>Trusted by 10k+ Pets</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <TrustBanner />

      {/* Featured Products Section */}
      <section className="container" style={{ padding: "8rem 0 4rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
          <div>
            <h2 style={{ fontSize: "3.2rem", fontWeight: 900, letterSpacing: "-0.03em" }}>Curated Highlights</h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem", fontSize: "1.2rem" }}>Handpicked excellence from our premium range.</p>
          </div>
          <Link href="/shop" className="hover-link" style={{ fontWeight: 800, color: "var(--text-primary)", fontSize: "1.1rem" }}>Full Shop &rarr;</Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "3rem" }}>
          {FEATURED_PRODUCTS.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Our Story Section / Lifestyle Branding */}
      <section className="container" style={{ padding: "8rem 0", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "6rem", alignItems: "center" }}>
        <div className="glass-panel" style={{ width: "100%", height: "500px", borderRadius: "2rem", overflow: "hidden", border: "1px solid rgba(255,255,255,0.05)" }}>
          <img
            src="/images/lifestyle.png"
            alt="Lifestyle bond"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div>
          <h2 style={{ fontSize: "3.5rem", fontWeight: 900, marginBottom: "2rem", letterSpacing: "-0.03em" }}>Built for the <br /><span className="text-gradient">Purest Bond.</span></h2>
          <p style={{ fontSize: "1.25rem", color: "var(--text-secondary)", marginBottom: "2rem", lineHeight: 1.7 }}>
            At IndoPets, we believe that the relationship between a pet and their owner is one of the most beautiful connections in life. Our mission is to enhance that bond by providing only the highest quality products—sourced responsibly and tested by experts.
          </p>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text-primary)" }}>100%</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 700 }}>NATURAL</p>
            </div>
            <div style={{ height: "40px", width: "1px", backgroundColor: "var(--border-color)" }}></div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text-primary)" }}>24/7</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 700 }}>SUPPORT</p>
            </div>
            <div style={{ height: "40px", width: "1px", backgroundColor: "var(--border-color)" }}></div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text-primary)" }}>75+</p>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: 700 }}>PARTNERS</p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="container" style={{ padding: "4rem 0 8rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
          <div>
            <h2 style={{ fontSize: "3.2rem", fontWeight: 900, letterSpacing: "-0.03em" }}>Fresh Arrivals</h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem", fontSize: "1.2rem" }}>The latest premium additions to the IndoPets collection.</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "3rem" }}>
          {NEW_ARRIVALS.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="container" style={{ padding: "4rem 0 10rem" }}>
        <div className="glass-panel" style={{ padding: "7rem 4rem", borderRadius: "3rem", textAlign: "center", background: "linear-gradient(135deg, rgba(20, 184, 166, 0.15) 0%, rgba(2, 132, 199, 0.1) 100%)", position: "relative", overflow: "hidden" }}>
          <img
            src="/images/quality_seal.png"
            alt="Quality Seal"
            style={{ position: "absolute", top: "-5rem", right: "-5rem", width: "400px", opacity: 0.1, pointerEvents: "none" }}
          />
          <h2 style={{ fontSize: "4.5rem", fontWeight: 900, marginBottom: "2rem", letterSpacing: "-0.04em" }}>Become an IndoPets Member</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.4rem", maxWidth: "700px", margin: "0 auto 4rem", lineHeight: 1.6 }}>
            Subscribe to join our exclusive community. Get 10% off your first premium order and stay updated with vet-curated tips.
          </p>
          <Link href="/shop" className="btn-primary" style={{ padding: "1.5rem 4rem", fontSize: "1.3rem" }}>Join The Family</Link>
        </div>
      </section>
    </main>
  );
}
