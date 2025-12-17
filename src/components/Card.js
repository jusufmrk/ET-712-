import { useState } from "react";
import ModalWindow from "./ModalWindow";

function Card({ product, cart, setCart }) {
  const [open, setOpen] = useState(false);

  const quantity = cart.filter((item) => item.id === product.id).length;

  const addItem = () => setCart([...cart, product]);

  const removeItem = () => {
    const index = cart.findIndex((item) => item.id === product.id);
    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  return (
    <div className="card">
      {/* CLICK IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="cardImg clickableImg"
        onClick={() => setOpen(true)}
      />

      <h3>{product.name}</h3>
      <p>${product.price}</p>

      <div className="qtyControls">
        <button onClick={removeItem}>−</button>
        <span>{quantity}</span>
        <button onClick={addItem}>+</button>
      </div>

      {/* MODAL */}
      {open && (
        <ModalWindow
          product={product}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}

export default Card;
