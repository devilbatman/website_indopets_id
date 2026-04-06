import Link from "next/link";
import { fetchProducts } from "@/app/actions";
import DeleteProductButton from "./DeleteProductButton";

export default async function Inventory() {
    const products = await fetchProducts() ?? [];

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
                <div>
                    <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>Inventory</h1>
                    <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>
                        {products.length} product{products.length !== 1 ? "s" : ""} in stock.
                    </p>
                </div>
                <Link href="/admin/dashboard/inventory/new" className="btn-primary" style={{ padding: "0.75rem 1.5rem" }}>
                    + Add Product
                </Link>
            </div>

            <div className="glass-panel" style={{ padding: "1.5rem", borderRadius: "1rem", overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>ID</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Product Name</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Category</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Price</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600 }}>Stock</th>
                            <th style={{ padding: "1rem", color: "var(--text-secondary)", fontWeight: 600, textAlign: "right" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr
                                key={product.id}
                                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                            >
                                <td style={{ padding: "1rem", color: "var(--text-secondary)", fontSize: "0.85rem" }}>#{product.id}</td>
                                <td style={{ padding: "1rem", fontWeight: 600 }}>{product.name}</td>
                                <td style={{ padding: "1rem" }}>
                                    <span style={{ backgroundColor: "rgba(20, 184, 166, 0.1)", color: "var(--accent-color)", padding: "0.25rem 0.5rem", borderRadius: "0.25rem", fontSize: "0.8rem", fontWeight: 600 }}>
                                        {product.category}
                                    </span>
                                </td>
                                <td style={{ padding: "1rem" }}>{product.price}</td>
                                <td style={{ padding: "1rem" }}>
                                    <span style={{ color: product.stock < 10 ? "#f59e0b" : "var(--text-primary)", fontWeight: product.stock < 10 ? 700 : 400 }}>
                                        {product.stock}
                                        {product.stock < 10 && <span style={{ marginLeft: "0.5rem", fontSize: "0.75rem", color: "#f59e0b" }}>⚠ Low</span>}
                                    </span>
                                </td>
                                <td style={{ padding: "1rem", textAlign: "right" }}>
                                    <Link
                                        href={`/admin/dashboard/inventory/${product.id}/edit`}
                                        className="hover-link"
                                        style={{ color: "var(--text-secondary)", marginRight: "1.5rem", fontWeight: 600, fontSize: "0.9rem" }}
                                    >
                                        Edit
                                    </Link>
                                    <DeleteProductButton id={product.id} name={product.name} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
