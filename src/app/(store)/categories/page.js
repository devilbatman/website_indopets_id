import { fetchProducts } from "@/app/actions";
import CategoryGrid from "./CategoryGrid";

const CATEGORY_ICONS = {
    "Dog Food": "🐕",
    "Cat Food": "🐈",
    "Accessories": "🎀",
    "Toys": "🎾",
    "Furniture": "🛏️",
    "Health & Care": "🏥",
};

export default async function Categories() {
    const dbProducts = await fetchProducts();
    const products = dbProducts || [];

    const categoryMap = {};
    products.forEach(p => {
        categoryMap[p.category] = (categoryMap[p.category] || 0) + 1;
    });

    const categories = Object.entries(categoryMap).map(([name, count]) => ({
        name,
        count,
        icon: CATEGORY_ICONS[name] || "📦",
    }));

    return (
        <main className="container" style={{ padding: "4rem 0" }}>
            <div style={{ marginBottom: "3rem", textAlign: "center" }}>
                <h1 style={{ fontSize: "3rem", fontWeight: 800 }}>Categories</h1>
                <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>Find exactly what your pet needs.</p>
            </div>
            <CategoryGrid categories={categories} />
        </main>
    );
}
