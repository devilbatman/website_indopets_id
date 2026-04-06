import { fetchProducts } from "@/app/actions";
import ShopClient from "./ShopClient";

export default async function Shop() {
    const dbProducts = await fetchProducts();
    const products = dbProducts || [];
    return <ShopClient products={products} />;
}
