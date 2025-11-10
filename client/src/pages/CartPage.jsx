const React, { useContext } = 'react';
import Cart from '../components/Cart';
import { CartContext } from '../context/CartContext';

const CartPage = () => {
    const { cartItems } = useContext(CartContext);

    return (
        <div>
            <h1>Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <Cart />
            )}
        </div>
    );
};

export default CartPage;