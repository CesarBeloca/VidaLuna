import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { fetchIngredients } from '../api';

export default function IngredientsList() {
    const { lang } = useLanguage();
    const [ingredients, setIngredients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchIngredients(lang)
            .then(setIngredients)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [lang]);

    if (loading) return <div className="loading">Loading ingredients...</div>;

    return (
        <div className="ingredients-page">
            <h1 className="section-title">Our Ingredients</h1>
            <div className="ingredients-grid">
                {ingredients.map(ing => (
                    <Link key={ing.id} to={`/ingredient/${ing.slug}`} className="ingredient-card">
                        {ing.image_url && <img src={ing.image_url} alt={ing.name} />}
                        <h3>{ing.name}</h3>
                    </Link>
                ))}
            </div>
        </div>
    );
}