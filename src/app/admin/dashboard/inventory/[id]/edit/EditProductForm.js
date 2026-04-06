"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { updateProduct } from "@/app/actions";

const CATEGORIES = ["Dog Food", "Cat Food", "Accessories", "Toys", "Furniture", "Health & Care"];

const inputStyle = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    border: "1px solid var(--border-color)",
    backgroundColor: "rgba(255,255,255,0.05)",
    color: "var(--text-primary)",
    outline: "none",
    transition: "border-color 0.15s",
};

export default function EditProductForm({ product }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const data = new FormData(e.target);
            await updateProduct(product.id, data);
            router.push("/admin/dashboard/inventory");
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel" style={{ maxWidth: "600px", padding: "2.5rem", borderRadius: "1rem" }}>
            {error && (
                <p style={{ color: "#ef4444", marginBottom: "1.5rem", fontWeight: 600 }}>
                    ⚠ {error}
                </p>
            )}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Product Name</label>
                    <input
                        name="name"
                        type="text"
                        defaultValue={product.name}
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                        required
                    />
                </div>

                <div style={{ display: "flex", gap: "1.5rem" }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Category</label>
                        <select
                            name="category"
                            defaultValue={product.category}
                            style={{ ...inputStyle, backgroundColor: "var(--surface-color)" }}
                        >
                            {CATEGORIES.map(c => (
                                <option key={c} value={c} style={{ backgroundColor: "var(--surface-color-light)" }}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Stock Quantity</label>
                        <input
                            name="stock"
                            type="number"
                            defaultValue={product.stock}
                            style={inputStyle}
                            onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Price</label>
                    <input
                        name="price"
                        type="text"
                        defaultValue={product.price}
                        placeholder="e.g. Rp 150.000"
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                        required
                    />
                </div>

                <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Description</label>
                    <textarea
                        name="description"
                        rows={4}
                        defaultValue={product.description || ""}
                        style={{ ...inputStyle, resize: "vertical" }}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                    />
                </div>

                <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: 600 }}>Change Product Image</label>
                    <input
                        name="image"
                        type="file"
                        accept="image/*"
                        style={inputStyle}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent-color)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                    />
                    {product.image_url && (
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.4rem" }}>
                            Current: <a href={product.image_url} target="_blank" rel="noreferrer" style={{ color: "var(--accent-color)" }}>View current image</a>
                        </p>
                    )}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "0.5rem" }}>
                    <Link href="/admin/dashboard/inventory" className="btn-secondary" style={{ display: "inline-flex", alignItems: "center" }}>
                        Cancel
                    </Link>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}
