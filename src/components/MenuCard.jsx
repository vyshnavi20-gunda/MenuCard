import { menuData } from "../data/menuData";
import CategorySection from "./CategorySection";

export default function MenuCard() {
    return (
        <div className="menu-card">
            <h1>MENU</h1>

            {menuData.map((section, index) => (
                <CategorySection
                    key={index}
                    category={section.category}
                    items={section.items}
                />
            ))}
        </div>
    );
}