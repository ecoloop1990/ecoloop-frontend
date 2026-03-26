import { Link } from "react-router-dom";
import cardImg from "../assets/img2.svg";

const HERO_STATS_FALLBACK = {
  tonsRecycled: 2500,
  revenueNaira: 48_000_000,
  co2SavedTons: 5200,
};

const CO2_KG_PER_TON = 500;

function formatRevenueNaira(n) {
  if (n >= 1e6) return "N" + (n / 1e6).toFixed(0) + "M";
  if (n >= 1e3) return "N" + (n / 1e3).toFixed(0) + "K";
  return "N" + n.toLocaleString();
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function LandingPageCard1() {
  const stats = HERO_STATS_FALLBACK;
  const statsLoading = false;
  const co2Saved =
    stats.co2SavedTons ||
    Math.round((stats.tonsRecycled * CO2_KG_PER_TON) / 1000);

  return (
    <section className="hero">
      <img src={cardImg} alt="" className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content">
        <span className="hero-badge">Transforming Industrial Waste Management</span>
        <h1 className="hero-title">
          Turn Industrial Waste Into Revenue<br />
          <span className="hero-title-brand">EcoLoop</span>
        </h1>
        <p className="hero-desc">
          EcoLoop connects SME factories across Africa with verified buyers who turn
          your metal scraps, plastic remnants, and wood offcuts into valuable
          resources while reducing environmental impact.
        </p>
        <div className="hero-cta">
          <Link to="/signup" className="btn btn-primary">Get Started</Link>
          <Link to="/signup" className="btn btn-outline-light">Sign up</Link>
        </div>
        <div className="hero-stats">
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => scrollToSection("about")}
            aria-label="Tons recycled – scroll to About"
          >
            <strong>{statsLoading ? "—" : stats.tonsRecycled.toLocaleString() + "+"}</strong>
            <span>Tons Recycled</span>
          </button>
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => scrollToSection("services")}
            aria-label="Revenue generated – scroll to Services"
          >
            <strong>{statsLoading ? "—" : formatRevenueNaira(stats.revenueNaira)}</strong>
            <span>Revenue Generated</span>
          </button>
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => scrollToSection("about")}
            aria-label="CO2 saved – scroll to About"
          >
            <strong>{statsLoading ? "—" : co2Saved.toLocaleString()}</strong>
            <span>Tons CO<sub>2</sub> Saved</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default LandingPageCard1;
