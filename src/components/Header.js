"use client";
import Link from 'next/link';
import { useCart } from './CartProvider';

export default function Header() {
    const { totalItems, toggleCart } = useCart();

    return (
        <header className="sticky top-6 z-[100] container mx-auto px-6">
            <div className="glass-panel px-10 py-5 rounded-full flex justify-between items-center border border-white/10 shadow-2xl backdrop-blur-2xl">
                <Link href="/" className="text-gradient text-3xl font-black tracking-tighter hover:scale-105 transition-transform active:scale-95 block">
                    IndoPets.
                </Link>

                <nav className="hidden md:flex gap-10">
                    <Link href="/shop" className="font-bold text-sm text-white hover:text-teal-400 transition-colors uppercase tracking-widest">Shop</Link>
                    <Link href="/categories" className="font-bold text-sm text-slate-400 hover:text-teal-400 transition-colors uppercase tracking-widest">Categories</Link>
                    <Link href="/admin/dashboard" className="font-bold text-sm text-slate-400 hover:text-teal-400 transition-colors uppercase tracking-widest">Admin</Link>
                </nav>

                <div className="flex gap-6 items-center">
                    <button
                        onClick={toggleCart}
                        className="btn-primary !py-3 !px-8 text-xs !font-black uppercase tracking-[0.1em] shadow-[0_10px_20px_rgba(20,184,166,0.2)]"
                    >
                        Cart ({totalItems})
                    </button>
                </div>
            </div>
        </header>
    );
}
