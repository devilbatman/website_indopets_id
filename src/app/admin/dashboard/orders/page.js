import { fetchOrders } from "@/app/actions";

export default async function AdminOrders() {
    const orders = await fetchOrders();

    return (
        <div>
            <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "2.5rem" }}>Orders</h1>

            <div className="glass-panel" style={{ padding: "1.5rem", borderRadius: "1rem", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Order ID</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Customer</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Items</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Total</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Status</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
                                    No orders found.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                                    <td style={{ padding: "1rem", color: "var(--text-secondary)" }}>#{order.id}</td>
                                    <td style={{ padding: "1rem" }}>
                                        <div style={{ fontWeight: 600 }}>{order.customer_name}</div>
                                        <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{order.customer_email}</div>
                                    </td>
                                    <td style={{ padding: "1rem" }}>
                                        <div style={{ fontSize: "0.9rem" }}>
                                            {order.items.map((item, idx) => (
                                                <div key={idx}>{item.quantity}x {item.name}</div>
                                            ))}
                                        </div>
                                    </td>
                                    <td style={{ padding: "1rem", fontWeight: 700 }}>{order.total_amount}</td>
                                    <td style={{ padding: "1rem" }}>
                                        <span style={{
                                            backgroundColor: "rgba(20, 184, 166, 0.1)",
                                            color: "var(--accent-color)",
                                            padding: "0.25rem 0.5rem",
                                            borderRadius: "0.25rem",
                                            fontSize: "0.8rem",
                                            fontWeight: 600,
                                            textTransform: "capitalize"
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
