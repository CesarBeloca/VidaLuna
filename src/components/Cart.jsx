import { useCart } from '../CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <p>Your cart is empty.</p>
                <Link to="/">Continue shopping</Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h2>Your cart</h2>
            <ul className="cart-items">
                {cart.map(item => (
                    <li key={item.id}>
                        <span>{item.name}</span>
                        <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                        />
                        <span>{((item.price_cents * item.quantity) / 100).toFixed(2)} Kč</span>
                        <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </li>
                ))}
            </ul>
            <div className="cart-total">Total: {(cartTotal / 100).toFixed(2)} Kč</div>
            <Link to="/checkout" className="checkout-button">Proceed to checkout</Link>
        </div>
    );
}