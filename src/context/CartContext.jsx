import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const toggleItem = (item) => {
        const exists = cart.find(i => i.id === item.id);

        if (exists) {
            setCart(cart.filter(i => i.id !== item.id));
        } else {
            setCart([...cart, item]);
        }
    };

    return (
        <CartContext.Provider value={{ cart, toggleItem }}>
            {children}
        </CartContext.Provider>
    );
};