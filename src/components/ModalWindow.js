function ModalWindow({ product, onClose }) {
  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modalBox" onClick={(e) => e.stopPropagation()}>
        <button className="modalClose" onClick={onClose}>✕</button>

        <img className="modalImg" src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <p><b>Price:</b> ${product.price}</p>
        <p style={{ color: "#b7c0cc" }}>
          High-performance sportswear built for comfort and training.
        </p>
      </div>
    </div>
  );
}

export default ModalWindow;
