import Card from "../components/Card";
import { accessoriesProducts } from "../data/products";

function Accessories({ cart, setCart }) {
  return (
    <div>
      <h1>Accessories</h1>
      {accessoriesProducts.map((item) => (
        <Card key={item.id} product={item} cart={cart} setCart={setCart} />
      ))}
    </div>
  );
}

export default Accessories;
