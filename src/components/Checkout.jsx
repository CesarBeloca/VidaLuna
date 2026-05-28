import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { createOrder } from '../api';

export default function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        customer_name: '',
        customer_email: '',
        customer_address: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            setError('Your cart is empty.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const orderData = {
                customer_name: form.customer_name,
                customer_email: form.customer_email,
                customer_address: form.customer_address,
                items: cart.map(item => ({ product_id: item.id, quantity: item.quantity })),
            };
            const result = await createOrder(orderData);
            clearCart();
            navigate(`/order/${result.token}`);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <input name="customer_name" placeholder="Full name" value={form.customer_name} onChange={handleChange} required />
                <input name="customer_email" type="email" placeholder="Email" value={form.customer_email} onChange={handleChange} required />
                <textarea name="customer_address" placeholder="Shipping address" value={form.customer_address} onChange={handleChange} required />
                <div className="order-summary">
                    <h3>Order summary</h3>
                    <ul>
                        {cart.map(item => (
                            <li key={item.id}>{item.name} x{item.quantity} – {((item.price_cents * item.quantity)/100).toFixed(2)} Kč</li>
                        ))}
                    </ul>
                    <strong>Total: {(cartTotal / 100).toFixed(2)} Kč</strong>
                </div>
                {error && <div className="error">{error}</div>}
                <button type="submit" disabled={loading}>{loading ? 'Placing order...' : 'Place order'}</button>
            </form>
        </div>
    );
}