"use client";
import { useState, useMemo } from "react";
import ProductCard from "@/components/ProductCard";

const ALL_CATEGORIES = ["Dog Food", "Cat Food", "Accessories", "Toys", "Furniture", "Health & Care"];

export default function ShopClient({ products }) {
    const [activeCategories, setActiveCategories] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const toggleCategory = (cat) => {
        setActiveCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const filtered = useMemo(() => {
        let result = products;

        if (activeCategories.length > 0) {
            result = result.filter(p => activeCategories.includes(p.category));
        }

        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description?.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
        }

        return result;
    }, [products, activeCategories, searchQuery]);

    return (
        <main className="container mx-auto py-16">
            <div className="flex flex-col md:flex-row gap-12 items-start">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 sticky top-32">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">Categories</h3>
                            {activeCategories.length > 0 && (
                                <button
                                    onClick={() => setActiveCategories([])}
                                    className="text-xs text-teal-400 font-bold hover:text-teal-300"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                        <ul className="space-y-4">
                            {ALL_CATEGORIES.map(cat => {
                                const count = products.filter(p => p.category === cat).length;
                                const active = activeCategories.includes(cat);
                                return (
                                    <li key={cat}>
                                        <label
                                            className={`flex items-center gap-3 cursor-pointer transition-colors ${active ? "text-white font-semibold" : "text-slate-400 hover:text-slate-200"}`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={active}
                                                onChange={() => toggleCategory(cat)}
                                                className="accent-teal-500 w-4 h-4 rounded"
                                            />
                                            {cat}
                                            <span className="ml-auto text-xs opacity-50">({count})</span>
                                        </label>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-10">
                        <h1 className="text-5xl font-black mb-4 text-white">Shop All</h1>
                        <div className="relative w-full">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50">🔍</span>
                            <input
                                type="text"
                                placeholder="Search premium products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 outline-none focus:border-teal-500/50 transition-all text-white placeholder:text-slate-500"
                            />
                        </div>
                    </div>

                    {filtered.length === 0 ? (
                        <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                            <p className="text-6xl mb-4">🐾</p>
                            <p className="text-xl font-medium text-white">No products found.</p>
                            <button onClick={() => setActiveCategories([])} className="mt-6 px-8 py-3 bg-teal-500 text-white rounded-full font-bold hover:bg-teal-600 transition-colors">Clear Filters</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filtered.map(product => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
