import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchOrderByToken } from '../api';

export default function OrderConfirmation() {
    const { token } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrderByToken(token)
            .then(setOrder)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [token]);

    if (loading) return <div>Loading order...</div>;
    if (error) return <div className="error">Order not found: {error}</div>;

    const total = (order.total_cents / 100).toFixed(2);
    return (
        <div className="order-confirmation">
            <h2>Thank you for your order, {order.customer_name}!</h2>
            <p>Order number: #{order.id}</p>
            <p>We’ve sent a confirmation email to {order.customer_email}.</p>
            <p>You can track your order using this link:</p>
            <pre>{window.location.origin}/order/{token}</pre>
            <h3>Order items</h3>
            <ul>
                {order.items.map(item => (
                    <li key={item.id}>{item.name} x{item.quantity} – {(item.price_cents_at_time * item.quantity / 100).toFixed(2)} Kč</li>
                ))}
            </ul>
            <p><strong>Total paid: {total} Kč</strong></p>
            <p>The order status is: <strong>{order.status}</strong>.</p>
        </div>
    );
}