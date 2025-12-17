import { womensProducts } from "../data/products";
import Card from "../components/Card";

function Womens({ cart, setCart }) {
    return (
        <div>
            <h1>Women's Sportswear</h1>
            {womensProducts.map((item) => (
                <Card
                    key={item.id}
                    product={item}        // prop should be "product" not "products"
                    cart={cart}           // prop should be "cart" not "card"
                    setCart={setCart}
                />
            ))}
        </div>
    );
}

export default Womens;
