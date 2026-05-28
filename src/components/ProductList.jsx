import { useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import { useCart } from '../CartContext';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        fetchProducts()
            .then(setProducts)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loading">Loading products...</div>;

    return (
        <div className="product-grid">
            {products.map(product => (
                <div key={product.id} className="product-card">
                    <img src={product.image_url || '/placeholder.png'} alt={product.name} />
                    <h3>{product.name}</h3>
                    <p className="price">{(product.price_cents / 100).toFixed(2)} Kč</p>
                    <button onClick={() => addToCart(product, 1)}>Add to cart</button>
                </div>
            ))}
        </div>
    );
}