import { fetchStats, fetchOrders } from "@/app/actions";

export default async function AdminDashboard() {
    const { totalProducts, lowStock } = await fetchStats();
    const orders = await fetchOrders();

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>Overview</h1>
                <div className="glass-panel" style={{ padding: "0.5rem 1rem", display: "flex", alignItems: "center", gap: "0.5rem", borderRadius: "2rem", fontSize: "0.85rem", border: totalProducts === 0 && orders.length === 0 ? "1px solid #ef4444" : "1px solid #10b981" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: totalProducts === 0 && orders.length === 0 ? "#ef4444" : "#10b981" }} />
                    <span style={{ color: totalProducts === 0 && orders.length === 0 ? "#ef4444" : "#10b981", fontWeight: 600 }}>
                        {totalProducts === 0 && orders.length === 0 ? "Database Empty / Check SQL" : "Connected to Supabase"}
                    </span>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
                <div className="glass-panel" style={{ padding: "2rem", borderRadius: "1rem" }}>
                    <p style={{ color: "var(--text-secondary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Products</p>
                    <p style={{ fontSize: "3rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "0.5rem", lineHeight: 1 }}>{totalProducts}</p>
                </div>
                <div className="glass-panel" style={{ padding: "2rem", borderRadius: "1rem" }}>
                    <p style={{ color: "var(--text-secondary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Low Stock Items</p>
                    <p style={{ fontSize: "3rem", fontWeight: 800, color: lowStock > 0 ? "#f59e0b" : "var(--accent-color)", marginTop: "0.5rem", lineHeight: 1 }}>{lowStock}</p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginTop: "0.5rem" }}>Products with stock &lt; 10</p>
                </div>
                <div className="glass-panel" style={{ padding: "2rem", borderRadius: "1rem" }}>
                    <p style={{ color: "var(--text-secondary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Active Orders</p>
                    <p style={{ fontSize: "3rem", fontWeight: 800, color: "var(--accent-color)", marginTop: "0.5rem", lineHeight: 1 }}>{orders.length}</p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginTop: "0.5rem" }}>Orders pending processing</p>
                </div>
            </div>
        </div>
    );
}
