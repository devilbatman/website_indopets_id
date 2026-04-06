import { fetchProductById } from "@/app/actions";
import EditProductForm from "./EditProductForm";
import Link from "next/link";

export default async function EditProduct({ params }) {
    const resolvedParams = await params;
    const product = await fetchProductById(resolvedParams.id);

    if (!product) {
        return (
            <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>Product Not Found</h1>
                <Link href="/admin/dashboard/inventory" className="btn-secondary">← Back to Inventory</Link>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: "2rem" }}>
                <Link href="/admin/dashboard/inventory" className="hover-link" style={{ color: "var(--text-secondary)", marginBottom: "1rem", display: "inline-block", fontWeight: 600 }}>
                    ← Back to Inventory
                </Link>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>Edit Product</h1>
            </div>
            <EditProductForm product={product} />
        </div>
    );
}
