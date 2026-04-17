import DishItem from "./DishItem";

export default function CategorySection({ category, items }) {
    return (
        <div>
            <h2>{category}</h2>

            {items.map((item, index) => (
                <DishItem key={index} item={item} />
            ))}
        </div>
    );
}