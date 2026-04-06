import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import CartSidebar from "@/components/CartSidebar";

export default function StoreLayout({ children }) {
    return (
        <CartProvider>
            <Header />
            <CartSidebar />
            <div style={{ flex: 1 }}>{children}</div>
            <Footer />
        </CartProvider>
    );
}
