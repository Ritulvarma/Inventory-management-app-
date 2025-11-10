import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/Signup";
import Inventory from "./pages/Inventory";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>🏠 Home</Link>
        <Link to="/signup" style={{ marginRight: "10px" }}>📝 Sign Up</Link>
        <Link to="/inventory">📦 Inventory</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/inventory" element={<Inventory />} />
      </Routes>
    </div>
  );
}
