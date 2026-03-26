import { Link } from "react-router-dom";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";
import { useAuth } from "../hooks/useAuth.js";

function Navbar() {
  const { isAuthenticated, user } = useAuth();
  const marketHref = user?.userType === "seller" ? "/seller/dashboard" : "/buyer/marketplace";

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        <img src={ecoLoopLogo} alt="EcoLoop" />
      </Link>
      <nav className="navbar-links">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</Link>
        <Link to="/about">About</Link>
        {isAuthenticated ? (
          <Link to={marketHref}>Marketplace</Link>
        ) : (
          <Link
            className="navbar-link navbar-link-inactive"
            aria-label="Marketplace – sign up or sign in to access"
            to="/login"
          >
            Marketplace
          </Link>
        )}
      </nav>
      <div className="navbar-actions">
        <Link to="/login" className="btn btn-outline">Sign in</Link>
        <Link to="/signup" className="btn btn-primary">Sign up</Link>
      </div>
    </header>
  );
}

export default Navbar;
