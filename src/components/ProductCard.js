"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function ProductCard({ id, name, price, image_url, image, category, description }) {
    const { addToCart, formatPrice } = useCart();
    const imgSrc = image_url || image;

    return (
        <Link href={`/shop/${id}`} className="group relative bg-[#0f141e]/60 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] block rounded-2xl border border-white/5">
            {/* Image Container */}
            <div className="aspect-square overflow-hidden relative bg-white/[0.02]">
                {imgSrc ? (
                    <img
                        src={imgSrc}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl opacity-20">🐾</div>
                )}
                {/* Subtle Badge */}
                <div className="absolute top-3 left-3 bg-teal-500/10 backdrop-blur-md border border-teal-500/20 text-teal-400 text-[9px] font-black px-2 py-1 rounded-md uppercase tracking-tighter">
                    {category}
                </div>
            </div>

            {/* Product Details */}
            <div className="p-5 flex flex-col gap-4">
                <div className="space-y-2">
                    {/* Title - Showing All */}
                    <h3 className="text-[16px] font-black leading-tight text-white group-hover:text-teal-400 transition-colors">
                        {name}
                    </h3>

                    {/* Description - Showing All */}
                    {description && (
                        <p className="text-[12px] leading-relaxed text-slate-400 font-medium italic">
                            {description}
                        </p>
                    )}
                </div>

                {/* Price - Vibrant, Large & Bold */}
                <div className="flex items-center gap-2">
                    <span className="text-[22px] font-black text-teal-400 drop-shadow-[0_0_8px_rgba(20,184,166,0.3)]">
                        {formatPrice(price)}
                    </span>
                </div>

                {/* Bottom Action Area */}
                <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-auto">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.5)]"></span>
                        Ready Stock
                    </span>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart({ id, name, price, image_url: imgSrc, category });
                        }}
                        className="bg-teal-500 hover:bg-teal-400 text-black px-4 py-2 rounded-xl transition-all duration-300 font-black text-[11px] uppercase tracking-widest shadow-lg shadow-teal-500/20 active:scale-95"
                    >
                        + Keranjang
                    </button>
                </div>
            </div>
        </Link>
    );
}
