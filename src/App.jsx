import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <div className="app-layout">
        <MenuCard />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;