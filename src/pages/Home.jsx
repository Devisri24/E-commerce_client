import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const API_URL = "http://localhost:5000/api";

  const submit = async (e) => {
    e.preventDefault();
   const url = isLogin
  ? `${API_URL}/auth/login`
  : `${API_URL}/auth/register`;
    const body = isLogin ? { email, password } : { name, email, password };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (data.token || data.message) {
      if (data.role === "admin") nav("/admin");
      else {
        setUser(data);
        nav("/products");
      }
    } else {
      alert(data.error);
    }
  };

  return (
    <div className="auth-form">
  <h2>{isLogin ? "Login" : "Register"}</h2>
  <form onSubmit={submit}>
    {!isLogin && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />}
    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
    <button type="submit">{isLogin ? "Login" : "Register"}</button>
  </form>
  <button onClick={() => setIsLogin(!isLogin)}>
    {isLogin ? "New user? Register" : "Already have an account? Login"}
  </button>
</div>

  );
};

export default Home;
