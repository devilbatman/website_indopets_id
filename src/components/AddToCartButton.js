"use client";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ product }) {
    const { addToCart } = useCart();
    return (
        <button onClick={() => addToCart(product)} className="btn-primary" style={{ flex: 1, fontSize: "1.1rem" }}>Add to Cart</button>
    );
}
