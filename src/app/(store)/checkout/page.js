"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { createOrder } from "@/app/actions";
import Link from "next/link";

export default function Checkout() {
    const { items, formattedTotal, items: cartItems, formatPrice } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        postalCode: ""
    });

    if (items.length === 0) {
        return (
            <div className="container" style={{ padding: "8rem 0", textAlign: "center" }}>
                <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "1rem" }}>Your cart is empty</h1>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Add some items to your cart before checking out.</p>
                <Link href="/shop" className="btn-primary" style={{ padding: "1rem 2rem" }}>Go to Shop</Link>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const orderData = {
                customer_name: formData.name,
                customer_email: formData.email,
                items: cartItems,
                total_amount: formattedTotal,
                status: 'pending'
            };

            await createOrder(orderData);
            router.push("/checkout/success");
        } catch (err) {
            console.error("Checkout error:", err);
            setError("Failed to process order. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto py-12 px-4 md:px-8">
            <h1 className="text-4xl font-black mb-10 text-white tracking-tight">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 bg-[#0f141e]/60 backdrop-blur-xl border border-white/5 p-8 rounded-3xl space-y-8">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                        <span className="w-10 h-10 bg-teal-500/10 text-teal-400 rounded-full flex items-center justify-center font-black">1</span>
                        <h2 className="text-xl font-bold text-white">Shipping Information</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-4 px-5 text-white outline-none focus:border-teal-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="john@email.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-4 px-5 text-white outline-none focus:border-teal-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Address</label>
                            <textarea
                                required
                                placeholder="Street Address, Apartment, etc."
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-4 px-5 text-white outline-none focus:border-teal-500/50 transition-all min-h-[120px] placeholder:text-slate-600"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">City</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="New York"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-4 px-5 text-white outline-none focus:border-teal-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-1">Postal Code</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="10001"
                                    value={formData.postalCode}
                                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                                    className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-4 px-5 text-white outline-none focus:border-teal-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-xs font-bold bg-red-500/10 p-4 rounded-xl border border-red-500/20">{error}</p>}

                        <div className="pt-6">
                            <button
                                type="submit"
                                className="w-full py-5 bg-teal-500 hover:bg-teal-400 text-black rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
                                disabled={loading}
                            >
                                {loading ? "Processing..." : `Pay Now — ${formattedTotal}`}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Summary Section */}
                <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
                    <div className="bg-[#0f141e]/40 backdrop-blur-md border border-white/5 p-8 rounded-3xl">
                        <h2 className="text-lg font-bold text-white mb-8 border-b border-white/5 pb-4">Order Summary</h2>
                        <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between gap-4">
                                    <div className="flex gap-3">
                                        <div className="w-12 h-12 bg-white/5 rounded-lg flex-shrink-0 overflow-hidden border border-white/5 text-[8px] flex items-center justify-center opacity-40">
                                            {item.image_url ? <img src={item.image_url} className="w-full h-full object-cover" /> : "🐾"}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-sm leading-tight line-clamp-1">{item.name}</p>
                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Quantity: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-black text-white text-sm whitespace-nowrap">{formatPrice(item.price)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5 space-y-3">
                            <div className="flex justify-between text-slate-400 text-xs font-bold uppercase tracking-widest">
                                <span>Subtotal</span>
                                <span>{formattedTotal}</span>
                            </div>
                            <div className="flex justify-between text-teal-400 text-xs font-bold uppercase tracking-widest">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between items-center text-white pt-4">
                                <span className="text-sm font-black uppercase tracking-wider">Total</span>
                                <span className="text-2xl font-black">{formattedTotal}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-teal-500/5 border border-teal-500/10 p-6 rounded-2xl flex items-center gap-4">
                        <span className="text-2xl">🛡️</span>
                        <div>
                            <p className="text-xs font-black text-white uppercase tracking-tight">Secure Payment</p>
                            <p className="text-[10px] text-slate-500 font-bold leading-tight mt-1">Your data is protected with high-level encryption.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
