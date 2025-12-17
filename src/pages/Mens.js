import { mensProducts } from "../data/products";
import Card from "../components/Card";

function Mens({ cart, setCart }) {
  return (
    <div>
      <h1>Men’s Sportswear</h1>
      {mensProducts.map((item) => (
        <Card
          key={item.id}
          product={item}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
}

export default Mens;
