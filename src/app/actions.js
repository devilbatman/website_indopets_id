"use server";

import { supabase, supabaseAdmin } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

// ── READ ────────────────────────────────────────────────────────────────────

export async function fetchProducts() {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.warn("Supabase fetchProducts warning:", error.message);
        return null;
    }
    return data;
}

export async function fetchProductById(id) {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.warn("Supabase fetchProductById warning:", error.message);
        return null;
    }
    return data;
}

export async function fetchStats() {
    const { count: totalProducts, error: countError } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });

    const { count: lowStock, error: stockError } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .lt('stock', 10);

    if (countError || stockError) {
        return { totalProducts: 0, lowStock: 0 };
    }
    return { totalProducts: totalProducts ?? 0, lowStock: lowStock ?? 0 };
}

// ── STORAGE ─────────────────────────────────────────────────────────────────

async function uploadImage(file) {
    if (!file || file.size === 0) return null;

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabaseAdmin.storage
        .from('product-images')
        .upload(filePath, file);

    if (uploadError) throw new Error(`Upload failed: ${uploadError.message}`);

    const { data } = supabaseAdmin.storage
        .from('product-images')
        .getPublicUrl(filePath);

    return data.publicUrl;
}

// ── WRITE ───────────────────────────────────────────────────────────────────

export async function createProduct(formData) {
    const name = formData.get('name');
    const category = formData.get('category');
    const price = formData.get('price');
    const stock = parseInt(formData.get('stock')) || 0;
    const description = formData.get('description') || '';
    const imageFile = formData.get('image');

    let image_url = formData.get('image_url'); // fallback if provided via text

    if (imageFile && imageFile.size > 0) {
        image_url = await uploadImage(imageFile);
    }

    const { error } = await supabaseAdmin
        .from('products')
        .insert([{ name, category, price, stock, description, image_url }]);

    if (error) throw new Error(error.message);

    revalidatePath('/');
    revalidatePath('/shop');
    revalidatePath('/admin/dashboard/inventory');
}

export async function updateProduct(id, formData) {
    const name = formData.get('name');
    const category = formData.get('category');
    const price = formData.get('price');
    const stock = parseInt(formData.get('stock')) || 0;
    const description = formData.get('description') || '';
    const imageFile = formData.get('image');

    let image_url = formData.get('image_url');

    if (imageFile && imageFile.size > 0) {
        image_url = await uploadImage(imageFile);
    }

    const updateData = { name, category, price, stock, description };
    if (image_url) updateData.image_url = image_url;

    const { error } = await supabaseAdmin
        .from('products')
        .update(updateData)
        .eq('id', id);

    if (error) throw new Error(error.message);

    revalidatePath('/');
    revalidatePath('/shop');
    revalidatePath(`/shop/${id}`);
    revalidatePath('/admin/dashboard/inventory');
}

export async function deleteProduct(id) {
    const { error } = await supabaseAdmin
        .from('products')
        .delete()
        .eq('id', id);

    if (error) throw new Error(error.message);

    revalidatePath('/');
    revalidatePath('/shop');
    revalidatePath('/admin/dashboard/inventory');
}

// ── ORDERS ──────────────────────────────────────────────────────────────────

export async function createOrder(orderData) {
    const { error } = await supabaseAdmin
        .from('orders')
        .insert([orderData]);

    if (error) throw new Error(error.message);

    revalidatePath('/admin/dashboard');
}

export async function fetchOrders() {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.warn("Supabase fetchOrders warning:", error.message);
        return [];
    }
    return data;
}
