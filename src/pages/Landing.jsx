import { Link } from "react-router-dom";

const Landing = () => {
      console.log("Landing rendered ✅");
  return (
    <div className="landing">
      <h1>Welcome to My E-Commerce Store 🛍️</h1>
      <p>Please choose how you want to continue:</p>
      <div className="landing-buttons">
        <Link to="/home">
          <button>User Login / Register</button>
        </Link>
        <Link to="/admin">
          <button>Admin Login</button>
        </Link>
      </div>
    </div>
  );
};

export default Landing;
