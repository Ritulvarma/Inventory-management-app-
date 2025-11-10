import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Finally, a modern inventory system</h1>
        <p>
          Reduce stockouts, speed up operations, optimize routes, and get real-time visibility.
        </p>

        <div className="home-buttons">
          <Link to="/signup">
            <button className="btn signup-btn">Get Started</button>
          </Link>
          <Link to="/inventory">
            <button className="btn inventory-btn">View Inventory</button>
          </Link>
        </div>
      </div>

      <footer className="home-footer">
        <p>© 2025 InventoryPro. Designed for simplicity and efficiency 🚀</p>
      </footer>
    </div>
  );
}

export default Home;
