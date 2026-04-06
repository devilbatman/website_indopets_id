"use client";
import Link from "next/link";

export default function CategoryGrid({ categories }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "2rem" }}>
            {categories.map((cat) => (
                <Link href={`/shop`} key={cat.name} style={{ textDecoration: "none", color: "inherit" }}>
                    <div
                        className="glass-panel"
                        style={{
                            padding: "2rem",
                            textAlign: "center",
                            transition: "transform var(--transition-normal)",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                        onMouseOut={(e) => e.currentTarget.style.transform = "none"}
                    >
                        <div style={{ fontSize: "3rem" }}>{cat.icon}</div>
                        <h3 style={{ fontSize: "1.5rem", fontWeight: 600 }}>{cat.name}</h3>
                        <p style={{ color: "var(--text-secondary)" }}>{cat.count} Products</p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
