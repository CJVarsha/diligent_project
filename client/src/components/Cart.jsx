const React, { useContext } = 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
    const { cartItems, totalPrice, removeFromCart } = useContext(CartContext);

    return (
        <div className="cart">
            <h2>Your Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id}>
                                <h3>{item.title}</h3>
                                <p>Price: ${item.price}</p>
                                <button onClick={() => removeFromCart(item.id)}>Remove</button>
                            </li>
                        ))}
                    </ul>
                    <h3>Total Price: ${totalPrice}</h3>
                    <button onClick={() => {/* Handle checkout */}}>Proceed to Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Cart;