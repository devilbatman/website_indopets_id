import Link from "next/link";

export default function Footer() {
    return (
        <footer style={{ borderTop: "1px solid var(--border-color)", padding: "6rem 0 3rem", marginTop: "4rem", backgroundColor: "rgba(0,0,0,0.3)" }}>
            <div className="container" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: "4rem", marginBottom: "4rem" }}>
                <div>
                    <h3 className="text-gradient" style={{ fontSize: "2rem", marginBottom: "1.5rem", fontWeight: "900", letterSpacing: "-0.04em" }}>IndoPets.</h3>
                    <p style={{ color: "var(--text-secondary)", lineHeight: "1.7", fontSize: "1rem", maxWidth: "300px" }}>
                        Premium pet supplies, curated with care and delivered with excellence across the Indonesian archipelago.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: "1.5rem", fontWeight: "800", fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Shop</h4>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", color: "var(--text-secondary)", padding: 0 }}>
                        <li><Link href="/shop" className="hover-link">All Products</Link></li>
                        <li><Link href="/categories" className="hover-link">Categories</Link></li>
                        <li><Link href="/shop?cat=Food" className="hover-link">Best Sellers</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: "1.5rem", fontWeight: "800", fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Support</h4>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", color: "var(--text-secondary)", padding: 0 }}>
                        <li><Link href="/faq" className="hover-link">Shipping FAQ</Link></li>
                        <li><Link href="/contact" className="hover-link">Contact Us</Link></li>
                        <li><Link href="/privacy" className="hover-link">Privacy Policy</Link></li>
                    </ul>
                </div>
                <div style={{ textAlign: "right" }}>
                    <h4 style={{ marginBottom: "1.5rem", fontWeight: "800", fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>Follow Us</h4>
                    <div style={{ display: "flex", gap: "1.5rem", justifyContent: "flex-end", fontSize: "1.5rem" }}>
                        <span style={{ cursor: "pointer" }} className="hover-link">📸</span>
                        <span style={{ cursor: "pointer" }} className="hover-link">🐦</span>
                        <span style={{ cursor: "pointer" }} className="hover-link">📘</span>
                    </div>
                </div>
            </div>
            <div className="container" style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "3rem", fontWeight: 500 }}>
                &copy; {new Date().getFullYear()} IndoPets. Premium Pet Care. All rights reserved.
            </div>
        </footer>
    );
}
