import {useEffect, useState} from 'react';
import {useParams, Link} from 'react-router-dom';
import {useLanguage} from '../LanguageContext';
import {fetchProductBySlug} from '../api';
import { fetchIngredientBySlug } from '../api';
import {useCart} from '../CartContext';

// Split ingredients by common delimiters: period, comma, bullet, newline
function splitIngredients(text) {
    if (!text) return [];
    // Try period first (since your data uses periods)
    if (text.includes('.')) {
        return text.split('.').map(s => s.trim()).filter(s => s);
    }
    // Try comma
    if (text.includes(',')) {
        return text.split(',').map(s => s.trim()).filter(s => s);
    }
    // Try bullet •
    if (text.includes('•')) {
        return text.split('•').map(s => s.trim()).filter(s => s);
    }
    // Fallback: split by newline
    return text.split('\n').map(s => s.trim()).filter(s => s);
}

export default function ProductDetail() {
    const {slug} = useParams();
    const {lang} = useLanguage();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedIngredient, setSelectedIngredient] = useState(null);
    const [error, setError] = useState('');
    const {addToCart} = useCart();
    const slugifyIngredient = (name) => {
        // Normalize to lowercase and remove diacritics
        let normalized = name.toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[éë]/g, 'e')
            .replace(/[íï]/g, 'i')
            .replace(/[úü]/g, 'u')
            .replace(/[óö]/g, 'o')
            .replace(/[áä]/g, 'a')
            .replace(/\s+/g, '-')
            .replace(/[^a-z-]/g, '');

        // Manual mapping for Czech/Slovak names to English slugs
        const mapping = {
            'levandule': 'lavender',
            'Levanduľa': 'lavender',
            'santalove-drevo': 'sandalwood',
            'cedrove-drevo': 'cedarwood',
            'salvej-muskatova': 'clary-sage',
            'salvia-muskatova': 'clary-sage',
            'mata-peprna': 'peppermint',
            'mata-pieporna': 'peppermint',
            'jitrocel': 'plantain',
            'skorocel': 'plantain',
            'kostival': 'comfrey',
            'nechtik': 'calendula',
            'mesicek': 'calendula',
            'bambucke-maslo': 'shea-butter',
            'vceli-vosk': 'beeswax',
            'kadidlo': 'frankincense',
            'tymian': 'thyme',
            'bazalka': 'basil',
            'citron': 'lemon',
            'citrón': 'lemon',
            'mata': 'mint',
            'zazvor': 'ginger',
            'kardamom': 'cardamom',
            'cypris': 'cypress',
            'jasmine': 'jasmine',
            'ruze': 'rose',
            'patsuli': 'patchouli',
            'bergamot': 'bergamot',
            'geranium': 'geranium',
            'palmarosa': 'palmarosa'
        };

        return mapping[normalized] || normalized;
    };

    useEffect(() => {
        setLoading(true);
        fetchProductBySlug(slug, lang)
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Product not found');
                setLoading(false);
            });
    }, [slug, lang]);

    useEffect(() => {
        setSelectedIngredient(null);  // close panel when language changes
    }, [lang]);

    if (loading) return <div className="loading">Loading product details...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!product) return null;

    // Split name into title + subtitle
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

    const handleIngredientClick = async (name, slug) => {
        if (selectedIngredient?.slug === slug) {
            setSelectedIngredient(null);
            return;
        }
        try {
            const data = await fetchIngredientBySlug(slug, lang);
            setSelectedIngredient({ ...data, displayName: name });
            // Scroll to panel after a short delay
            setTimeout(() => {
                const panel = document.getElementById('ingredient-panel');
                if (panel) panel.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } catch (err) {
            console.error(err);
        }
    };

    return (<div className="product-detail-page">
        <div className="product-detail-container">
            <div className="product-detail-card">
                <div className="product-detail-image">
                    <img src={product.image_url || '/placeholder.png'} alt={product.name}/>
                </div>
                <div className="product-detail-info">
                    <h1>{title}</h1>
                    {subtitle && <h2 className="product-detail-subtitle">{subtitle}</h2>}
                    {/* intro text */}
                    {product.intro_text && (<div className="product-detail-intro">
                        <p>{product.intro_text}</p>
                    </div>)}

                    {/* full description */}
                    {product.full_description && (<div className="product-detail-description">
                        <h3>Description</h3>
                        <p>{product.full_description}</p>
                    </div>)}

                    {/* ingredients */}
                    {product.ingredients_text && (<div className="product-detail-ingredients">
                        <h3>Ingredients</h3>
                        <div className="ingredients-list">
                            {splitIngredients(product.ingredients_text).map((name, idx) => {
                                const trimmed = name.trim();
                                if (!trimmed) return null;
                                const slug = slugifyIngredient(trimmed);
                                return (
                                    <span key={idx} className="ingredient-item-wrapper">
                                        <button
                                            key={idx}
                                            className="ingredient-link"
                                            onClick={() => handleIngredientClick(trimmed, slug)}
                                        >
                                            {trimmed}
                                        </button>
                                        {idx < splitIngredients(product.ingredients_text).length - 1 && (
                                            <span className="ingredient-separator">, </span>)}
                                    </span>);
                            })}
                        </div>
                    </div>)}
                </div>

                {selectedIngredient && (
                    <div
                        id="ingredient-panel"
                        className="ingredient-panel"
                        onClick={() => setSelectedIngredient(null)}
                    >
                        {selectedIngredient.image_url && (
                            <img src={selectedIngredient.image_url} alt={selectedIngredient.name} className="ingredient-panel-image" />
                        )}
                        <div className="ingredient-panel-info">
                            <h4>{selectedIngredient.displayName}</h4>
                            <p>{selectedIngredient.description}</p>
                        </div>
                    </div>
                )}

                {/* price + add to cart */}
                <div className="product-detail-footer">
                    <Link to="/products" className="back-link">← Back to products</Link>
                    <div className="product-detail-price-action">
                        <span className="product-detail-price">{(product.price_cents / 100).toFixed(2)} Kč</span>
                        <button className="add-to-cart-btn" onClick={() => addToCart(product, 1)}>Add to cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>);
}
