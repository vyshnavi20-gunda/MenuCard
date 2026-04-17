import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function DishItem({ item }) {
    const { cart, toggleItem } = useContext(CartContext);

    const added = cart.find(i => i.id === item.id);

    return (
        <div className="dish-card">
            <img src={item.image} alt={item.name} />

            <div className="info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <span>⭐ {item.rating}</span>
                <h4>₹{item.price}</h4>
            </div>

            <button onClick={() => toggleItem(item)}>
                {added ? "Remove" : "Add"}
            </button>
        </div>
    );
}