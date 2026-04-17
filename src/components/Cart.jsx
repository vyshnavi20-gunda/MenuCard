import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
    const { cart } = useContext(CartContext);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="cart">
            <h2>🛒 Cart ({cart.length})</h2>

            {cart.length === 0 ? (
                <p>No items added</p>
            ) : (
                <>
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <span>{item.name}</span>
                            <span>₹{item.price}</span>
                        </div>
                    ))}

                    <hr />
                    <h3>Total: ₹{total}</h3>
                </>
            )}
        </div>
    );
}