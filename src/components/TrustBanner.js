export default function TrustBanner() {
    const benefits = [
        { icon: "📦", title: "Nationwide Delivery", desc: "Reliable shipping across Indonesia" },
        { icon: "🛡️", title: "Premium Guarantee", desc: "100% authentic and vet-approved" },
        { icon: "💳", title: "Secure Checkout", desc: "Fully encrypted payment processing" },
        { icon: "⭐", title: "Pet Experts", desc: "Curated by professional caretakers" },
    ];

    return (
        <section className="container" style={{ padding: "2rem 0" }}>
            <div
                className="glass-panel"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "3rem",
                    padding: "4rem 3rem",
                    borderRadius: "2.5rem",
                    border: "1px solid rgba(255, 255, 255, 0.05)"
                }}
            >
                {benefits.map((b, idx) => (
                    <div key={idx} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "2.8rem", marginBottom: "1.5rem", opacity: 0.9 }}>{b.icon}</div>
                        <h4 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>{b.title}</h4>
                        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, maxWidth: "200px", margin: "0 auto" }}>{b.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
