"use client";
import { useCart } from "./CartProvider";
import Link from "next/link";

export default function CartSidebar() {
    const { items, isCartOpen, toggleCart, removeFromCart, updateQuantity, formattedTotal, formatPrice } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={toggleCart}
            />

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-[#0f141e] border-l border-white/5 z-[101] flex flex-col shadow-2xl transition-transform duration-500 ease-out ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl font-black text-white tracking-tight">Your Shopping Cart</h2>
                        <span className="bg-teal-500/10 text-teal-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-teal-500/20">
                            {items.length} Items
                        </span>
                    </div>
                    <button
                        onClick={toggleCart}
                        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors text-slate-400 hover:text-white"
                    >
                        <span className="text-2xl">&times;</span>
                    </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                            <span className="text-6xl mb-4">🛒</span>
                            <p className="text-lg font-bold text-white">Cart is Empty</p>
                            <p className="text-sm text-slate-400 mt-2">Add some premium products <br />for your beloved pets!</p>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-4 group bg-white/[0.01] p-3 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="w-20 h-20 bg-white/5 rounded-xl overflow-hidden border border-white/5 flex-shrink-0">
                                    {item.image_url ? (
                                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-2xl opacity-20">🐾</div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-[14px] font-bold text-white leading-tight mb-1 line-clamp-2">{item.name}</h4>
                                        <p className="text-[14px] font-black text-teal-400">{formatPrice(item.price)}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center bg-white/5 rounded-lg border border-white/10">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center text-xs font-bold text-white">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-[10px] font-bold text-red-500/50 hover:text-red-500 uppercase tracking-widest transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / Summary */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-white/5 bg-white/[0.02]">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Total Payment</span>
                            <span className="text-2xl font-black text-white">{formattedTotal}</span>
                        </div>
                        <Link
                            href="/checkout"
                            onClick={toggleCart}
                            className="w-full py-4 bg-teal-500 hover:bg-teal-400 text-black rounded-xl font-black text-sm uppercase tracking-widest text-center transition-all shadow-lg shadow-teal-500/20 active:scale-95"
                        >
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
