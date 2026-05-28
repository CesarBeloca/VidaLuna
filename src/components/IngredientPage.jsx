import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { fetchIngredientBySlug } from '../api';

export default function IngredientPage() {
    const { slug } = useParams();
    const { lang } = useLanguage();
    const [ingredient, setIngredient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        fetchIngredientBySlug(slug, lang)
            .then(data => {
                setIngredient(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Ingredient not found');
                setLoading(false);
            });
    }, [slug, lang]);

    if (loading) return <div className="loading">Loading ingredient...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!ingredient) return null;

    return (
        <div className="ingredient-page">
            <div className="ingredient-container">
                <Link to="/ingredients" className="back-link">← Back to all ingredients</Link>
                <div className="ingredient-card-single">
                    {ingredient.image_url && <img src={ingredient.image_url} alt={ingredient.name} className="ingredient-image" />}
                    <h1>{ingredient.name}</h1>
                    <p className="ingredient-description">{ingredient.description}</p>
                </div>
            </div>
        </div>
    );
}