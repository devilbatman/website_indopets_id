import Link from "next/link";

export default function CheckoutSuccess() {
    return (
        <div className="container" style={{ padding: "8rem 0", textAlign: "center" }}>
            <div style={{ fontSize: "5rem", marginBottom: "2rem" }}>🎉</div>
            <h1 style={{ fontSize: "3.5rem", fontWeight: 800, marginBottom: "1.5rem" }}>Order Confirmed!</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.25rem", maxWidth: "600px", margin: "0 auto 3rem" }}>
                Thank you for your purchase. We've received your order and will begin processing it right away. A confirmation email has been sent to you.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                <Link href="/shop" className="btn-primary" style={{ padding: "1rem 2rem" }}>Continue Shopping</Link>
                <Link href="/" className="btn-secondary" style={{ padding: "1rem 2rem" }}>Back to Home</Link>
            </div>
        </div>
    );
}
