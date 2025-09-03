import { Link } from "react-router-dom";

const TopBar = ({ cartCount, logout }) => {
  return (
    <div className="topbar">
      <Link to="/products">Products</Link>
      <Link to="/cart">🛒 Cart ({cartCount})</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default TopBar;
