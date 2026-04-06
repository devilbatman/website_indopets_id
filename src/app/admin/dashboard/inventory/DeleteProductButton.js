"use client";
import { useState } from "react";
import { deleteProduct } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function DeleteProductButton({ id, name }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        setLoading(true);
        try {
            await deleteProduct(id);
            router.refresh();
        } catch (err) {
            alert("Failed to delete: " + err.message);
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className="hover-link"
            style={{ color: loading ? "var(--text-secondary)" : "#ef4444", fontWeight: 600, fontSize: "0.9rem", background: "none", border: "none", cursor: loading ? "not-allowed" : "pointer" }}
        >
            {loading ? "Deleting..." : "Delete"}
        </button>
    );
}
