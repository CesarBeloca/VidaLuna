const API_BASE = '/api';

export async function fetchProducts(lang = 'en', category = null) {
    let url = `${API_BASE}/products?lang=${lang}`;
    if (category) url += `&category=${category}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
}

export async function fetchProductBySlug(slug, lang = 'en') {
    const res = await fetch(`${API_BASE}/products/${slug}?lang=${lang}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
}

export async function createOrder(orderData) {
    const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Order creation failed');
    }
    return res.json();
}

export async function fetchOrderByToken(token) {
    const res = await fetch(`${API_BASE}/orders/${token}`);
    if (!res.ok) throw new Error('Order not found');
    return res.json();
}

export async function fetchIngredients(lang = 'en') {
    const res = await fetch(`${API_BASE}/ingredients?lang=${lang}`);
    if (!res.ok) throw new Error('Failed to fetch ingredients');
    return res.json();
}

export async function fetchIngredientBySlug(slug, lang = 'en') {
    const res = await fetch(`${API_BASE}/ingredients/${slug}?lang=${lang}`);
    if (!res.ok) throw new Error('Ingredient not found');
    return res.json();
}

