import { useEffect, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { fetchProducts } from '../api';
import { useCart } from '../CartContext';
import {Link} from "react-router-dom";

export default function ProductsPage() {
    const { lang } = useLanguage();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();


    useEffect(() => {
        setLoading(true);
        fetchProducts(lang)
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [lang]);

    if (loading) return <div className="loading">Loading products...</div>;

    const perfumes = products.filter(p => p.category === 'perfume');
    const kits = products.filter(p => p.category === 'kit');
    const creamsAndOils = products.filter(p => p.category === 'cream' || p.category === 'oil');

    return (
        <div className="products-page">
            <h2 className="section-title">Goddess Perfumes</h2>
            <div className="product-grid">
                {perfumes.map(product => (
                    <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
            </div>

            {kits.length > 0 && (
                <>
                    <h2 className="section-title">Set</h2>
                    <div className="product-grid">
                        {kits.map(product => (
                            <ProductCard key={product.id} product={product} addToCart={addToCart} />
                        ))}
                    </div>
                </>
            )}

            <h2 className="section-title">Creams & Oils</h2>
            <div className="product-grid">
                {creamsAndOils.map(product => (
                    <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
            </div>
        </div>
    );
}

function ProductCard({ product, addToCart }) {
    const goddessName = product.goddess;
    // Determine card class: goddess-specific or no-goddess
    const cardClass = goddessName
        ? `product-card goddess-${goddessName.toLowerCase()}`
        : 'product-card no-goddess';

    const productPhoto = product.image_url || '/placeholder.png';

    // Split name at dash (support ' – ' or ' - ')
    let title = product.name;
    let subtitle = '';
    const dashIndex = product.name.indexOf(' – ');
    if (dashIndex === -1) {
        const shortDashIndex = product.name.indexOf(' - ');
        if (shortDashIndex !== -1) {
            title = product.name.substring(0, shortDashIndex);
            subtitle = product.name.substring(shortDashIndex + 3);
        }
    } else {
        title = product.name.substring(0, dashIndex);
        subtitle = product.name.substring(dashIndex + 3);
    }

    return (
        <div className={cardClass}>
            <div className="product-card-overlay">
                <div className="product-image-wrapper">
                    <img src={productPhoto} alt={product.name} className="product-image" />
                </div>
                <div className="product-info">
                    <h3 className="product-title">{title}</h3>
                    {subtitle && <p className="product-subtitle">{subtitle}</p>}
                    <p className="product-price">{(product.price_cents / 100).toFixed(2)} Kč</p>
                    <Link to={`/product/${product.slug}`} className="details-link">Details</Link>
                    <button onClick={() => addToCart(product, 1)}>Add to cart</button>
                </div>
            </div>
        </div>
    );
}