import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/mens">Men</Link> |{" "}
      <Link to="/womens">Women</Link> |{" "}
      <Link to="/cart">Cart ({cartCount})</Link>
    </nav>
  );
}

export default Navbar;
