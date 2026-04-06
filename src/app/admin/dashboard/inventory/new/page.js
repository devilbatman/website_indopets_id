"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createProduct } from "@/app/actions";

export default function NewProduct() {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: "", category: "Dog Food", price: "", stock: "" });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("category", formData.category);
            data.append("price", formData.price);
            data.append("stock", formData.stock);
            if (formData.image) {
                data.append("image", formData.image);
            }

            await createProduct(data);
            setSuccess(true);
            setLoading(false);
        } catch (err) {
            console.error(err);
            alert("Failed to save product. Did you supply Supabase credentials in .env.local?");
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="container" style={{ padding: "4rem 0", textAlign: "center" }}>
                <div className="glass-panel" style={{ maxWidth: "500px", margin: "0 auto", padding: "4rem 2rem", borderRadius: "2rem" }}>
                    <div style={{ fontSize: "5rem", marginBottom: "2rem" }}>🎉</div>
                    <h2 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1.5rem" }}>Product Added!</h2>
                    <p style={{ color: "var(--text-secondary)", marginBottom: "3rem", fontSize: "1.1rem" }}>
                        Your new product is now live on the storefront. What would you like to do next?
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <Link href="/" className="btn-primary" style={{ padding: "1.2rem" }}>View On Homepage</Link>
                        <Link href="/shop" className="btn-secondary" style={{ padding: "1.2rem" }}>Check Shop Page</Link>
                        <button onClick={() => { setSuccess(false); setFormData({ name: "", category: "Dog Food", price: "", stock: "" }); }} style={{ marginTop: "1rem", color: "var(--accent-color)", fontWeight: 700 }}>
                            Add Another Product
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: "2rem" }}>
                <Link href="/admin/dashboard/inventory" className="hover-link" style={{ color: "var(--text-secondary)", marginBottom: "1rem", display: "inline-block", fontWeight: 600 }}>&larr; Back to Inventory</Link>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>Add New Product</h1>
            </div>

            <div className="glass-panel" style={{ maxWidth: "600px", padding: "2.5rem", borderRadius: "1rem" }}>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Product Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Premium Salmon Kibble"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none", transition: "border-color var(--transition-fast)" }}
                            onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                            required
                        />
                    </div>

                    <div style={{ display: "flex", gap: "1.5rem" }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "var(--surface-color)", color: "var(--text-primary)", outline: "none" }}
                            >
                                <option value="Dog Food" style={{ backgroundColor: "var(--surface-color-light)" }}>Dog Food</option>
                                <option value="Cat Food" style={{ backgroundColor: "var(--surface-color-light)" }}>Cat Food</option>
                                <option value="Accessories" style={{ backgroundColor: "var(--surface-color-light)" }}>Accessories</option>
                                <option value="Toys" style={{ backgroundColor: "var(--surface-color-light)" }}>Toys</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Stock Quantity</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none" }}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Price</label>
                        <input
                            type="text"
                            placeholder="e.g. Rp 150.000"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none" }}
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Product Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                            style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.5rem", border: "1px solid var(--border-color)", backgroundColor: "rgba(255,255,255,0.05)", color: "var(--text-primary)", outline: "none" }}
                        />
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.4rem" }}>Direct upload to Supabase Storage</p>
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "1rem" }}>
                        <Link href="/admin/dashboard/inventory" className="btn-secondary" style={{ display: "inline-flex", alignItems: "center" }}>Cancel</Link>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : "Save Product"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
