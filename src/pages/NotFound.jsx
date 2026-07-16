import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Oops! Page not found</h2>
      <p>
        The page you requested doesn't exist or has been moved.
      </p>

      <Link to="/">
        <button>🏠 Back to Home</button>
      </Link>
    </div>
  );
}

export default NotFound;