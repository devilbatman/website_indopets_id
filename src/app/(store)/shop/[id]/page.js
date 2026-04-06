import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { fetchProductById } from "@/app/actions";
import { formatPrice } from "@/lib/utils";

export default async function ProductDetail({ params }) {
    const resolvedParams = await params;
    const product = await fetchProductById(resolvedParams.id);

    if (!product) {
        return (
            <main className="container" style={{ padding: "4rem 0", textAlign: "center" }}>
                <p style={{ fontSize: "5rem", marginBottom: "1rem" }}>🐾</p>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "1rem" }}>Product Not Found</h1>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
                    This product may have been removed or the link is incorrect.
                </p>
                <Link href="/shop" className="btn-primary" style={{ padding: "0.75rem 2rem" }}>
                    Back to Shop
                </Link>
            </main>
        );
    }

    const features = product.description
        ? product.description.split(". ").filter(Boolean).slice(0, 4)
        : ["Premium quality", "Tested by vets", "Made for Indonesian pets", "Fast delivery"];

    return (
        <main className="container mx-auto py-10 px-4 md:px-8">
            <Link href="/shop" className="text-slate-500 hover:text-white mb-10 inline-flex items-center gap-2 font-bold transition-colors group">
                <span className="text-xl group-hover:-translate-x-1 transition-transform">&larr;</span> Back to Shop
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                {/* Product Image Section */}
                <div className="space-y-6">
                    <div className="bg-[#0f141e]/40 aspect-square flex items-center justify-center overflow-hidden rounded-3xl border border-white/5 relative group">
                        {product.image_url ? (
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                        ) : (
                            <div className="text-8xl opacity-10">🐾</div>
                        )}
                        <div className="absolute top-6 left-6 bg-teal-500/10 backdrop-blur-xl px-4 py-1.5 rounded-full border border-teal-500/20">
                            <span className="text-teal-400 font-extrabold uppercase tracking-widest text-[10px]">{product.category}</span>
                        </div>
                    </div>
                </div>

                {/* Product Info Section */}
                <div className="flex flex-col min-h-full">
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-black mb-3 tracking-tight text-white leading-tight">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">100+ Sold</span>
                            <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                            <span className="text-xs font-bold uppercase tracking-widest text-teal-400">⭐ 4.9 (45 reviews)</span>
                        </div>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 mb-8">
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="text-3xl font-black text-white">{formatPrice(product.price)}</span>
                        </div>
                        <div className={`text-[11px] font-black inline-flex items-center gap-2 px-3 py-1 rounded-md ${product.stock > 0 ? "bg-teal-500/10 text-teal-400 border border-teal-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"}`}>
                            {product.stock > 0 ? `IN STOCK (${product.stock})` : "OUT OF STOCK"}
                        </div>
                    </div>

                    {product.description && (
                        <div className="mb-10 border-b border-white/5 pb-8">
                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Product Description</h4>
                            <p className="text-slate-400 text-base leading-relaxed font-normal">
                                {product.description}
                            </p>
                        </div>
                    )}

                    <div className="mb-10">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Product Highlights</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-white/[0.01] px-4 py-3 rounded-xl border border-white/5">
                                    <span className="flex-shrink-0 w-6 h-6 bg-teal-500/10 text-teal-400 rounded-full flex items-center justify-center text-[10px] font-black">✓</span>
                                    <span className="text-slate-300 font-bold text-xs tracking-tight">{feature.trim().replace(/\.$/, "")}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto space-y-4 pt-10">
                        <div className="flex gap-4">
                            <AddToCartButton product={product} disabled={product.stock === 0} className="flex-1" />
                        </div>
                        <p className="text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            ⚡️ FREE SHIPPING WORLDWIDE
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
