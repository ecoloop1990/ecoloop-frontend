import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";
import AvatarMenu from "../components/AvatarMenu";
import { getMyTransactions } from "../services/transactionsApi";
import { getFriendlyMessage } from "../utils/errorMessages";
import { computeBuyerProgressLevel } from "../utils/buyerProgress";

const IconGrid = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
);
const IconBag = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
);
const IconMessage = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);
const IconOrder = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
);
const IconUser = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
);

function Stars({ value }) {
  const v = Math.min(5, Math.max(0, value));
  const full = Math.floor(v);
  const half = v % 1 >= 0.5;
  return (
    <span className="buyer-stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full || (i === full + 1 && half) ? "filled" : ""}><IconStar /></span>
      ))}
      <span className="buyer-stars-num">{value}</span>
    </span>
  );
}

const FALLBACK_ORDERS = [
  { id: "fb1", material: "Industrial Polyethylene (HDPE)", quantity: "1200 kg", seller: "GreenTech Manufacturing", rating: 4.5, location: "Ikeja, Lagos - 3.5 km", statusGroup: "Pending" },
  { id: "fb2", material: "Scrap Aluminum Mix", quantity: "900 kg", seller: "Metro Metals Corp", rating: 4.0, location: "Apapa, Lagos - 5.8 km", statusGroup: "Awaiting Delivery" },
  { id: "fb3", material: "Recycled Cardboard Bales", quantity: "2.4 Tons", seller: "EcoPack Solutions", rating: 5.0, location: "Victoria Island, Lagos - 3.2 km", statusGroup: "Completed" },
];

function parseQuantityToKg(qty) {
  if (qty == null || qty === "") return 0;
  if (typeof qty === "number") return qty;
  const s = String(qty).toLowerCase();
  const num = parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  if (s.includes("ton")) return num * 1000;
  if (s.includes("kg")) return num;
  return num;
}

function formatQuantity(kg) {
  const n = Number(kg) || 0;
  return n >= 1000 ? `${(n / 1000).toFixed(1)} Tons` : `${Math.round(n)} kg`;
}

function normalizeStatusGroup(status) {
  const s = String(status || "PENDING").toUpperCase();
  if (s === "COMPLETED") return "Completed";
  if (s === "ACCEPTED" || s === "IN_TRANSIT" || s === "AWAITING_DELIVERY" || s === "SHIPPED") return "Awaiting Delivery";
  return "Pending";
}

function transactionToOrderRow(t) {
  const qtyKg = parseQuantityToKg(t?.quantity);
  return {
    id: String(t?.id ?? `${t?.listingId ?? "tx"}_${t?.createdAt ?? Date.now()}`),
    material: t?.listing?.title || t?.listing?.materialType || "—",
    quantity: formatQuantity(qtyKg),
    seller: t?.seller?.name || t?.listing?.sellerName || "Seller",
    rating: t?.listing?.rating ?? 4,
    location: t?.listing?.location || t?.listing?.state || "—",
    statusGroup: normalizeStatusGroup(t?.status),
    raw: t,
  };
}

function sumSpend(transactions) {
  const list = Array.isArray(transactions) ? transactions : [];
  return list.reduce((acc, t) => {
    const explicit =
      Number(t?.totalPrice) ||
      Number(t?.totalAmount) ||
      Number(t?.amount) ||
      0;
    if (Number.isFinite(explicit) && explicit > 0) return acc + explicit;
    const qtyKg = parseQuantityToKg(t?.quantity);
    const unitPrice = Number(t?.price) ?? Number(t?.listing?.price) ?? 0;
    if (Number.isFinite(unitPrice) && unitPrice > 0 && qtyKg > 0) return acc + unitPrice * qtyKg;
    return acc;
  }, 0);
}

export default function BuyerOrders() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const token = typeof window !== "undefined" ? window.localStorage?.getItem("ecoloop_token") : null;
    setLoading(true);
    setError("");
    if (!token) {
      setTransactions([]);
      setLoading(false);
      return () => { cancelled = true; };
    }

    getMyTransactions()
      .then(({ transactions: list }) => {
        if (!cancelled) setTransactions(Array.isArray(list) ? list : []);
      })
      .catch((err) => {
        if (cancelled) return;
        const status = err && typeof err.status === "number" ? err.status : null;
        const raw = err instanceof Error ? err.message : "Failed to load orders.";
        setError(getFriendlyMessage(status, raw, "orders"));
        setTransactions([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const orderRows = useMemo(() => {
    if (transactions.length > 0) return transactions.map(transactionToOrderRow);
    return [];
  }, [transactions]);

  const progressLevel = useMemo(() => {
    const completedKg = (Array.isArray(transactions) ? transactions : [])
      .filter((t) => String(t?.status || "").toUpperCase() === "COMPLETED")
      .reduce((sum, t) => sum + parseQuantityToKg(t?.quantity), 0);
    return computeBuyerProgressLevel(completedKg / 1000);
  }, [transactions]);

  const pending = orderRows.filter((o) => o.statusGroup === "Pending");
  const awaiting = orderRows.filter((o) => o.statusGroup === "Awaiting Delivery");
  const completed = orderRows.filter((o) => o.statusGroup === "Completed");
  const activeCount = pending.length + awaiting.length;
  const totalSpend = sumSpend(transactions);

  return (
    <div className="buyer-layout">
      <aside className="buyer-sidebar">
        <Link to="/" className="buyer-sidebar-logo">
          <img src={ecoLoopLogo} alt="EcoLoop" />
        </Link>
        <nav className="buyer-sidebar-nav">
          <Link to="/buyer/dashboard" className="buyer-nav-item">
            <IconGrid /> <span>Dashboard</span>
          </Link>
          <Link to="/marketplace" className="buyer-nav-item">
            <IconBag /> <span>My Marketplace</span>
          </Link>
          <Link to="/buyer/messages" className="buyer-nav-item">
            <IconMessage /> <span>Messages</span>
          </Link>
          <Link to="/buyer/orders" className="buyer-nav-item buyer-nav-item-active">
            <IconOrder /> <span>Orders</span>
          </Link>
          <Link to="/buyer/account" className="buyer-nav-item">
            <IconUser /> <span>Account Settings</span>
          </Link>
        </nav>
        <div className="buyer-progress">
          <div className="buyer-progress-label">PROGRESS LEVEL</div>
          <div className="buyer-progress-bar-wrap">
            <div className="buyer-progress-bar-inner">
              <span className="buyer-progress-tier">
                {loading ? "—" : `Tier ${progressLevel.tierNum}: ${progressLevel.tierName}`}
              </span>
              <div
                className="buyer-progress-fill"
                style={{ width: loading ? "0%" : `${progressLevel.fillPct}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      <div className="buyer-main">
        <header className="seller-topbar seller-topbar-gray seller-topbar-with-breadcrumb buyer-dashboard-topbar">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/buyer/dashboard">Dashboard</Link>
            <span className="breadcrumb-sep">&gt;</span>
            <span className="breadcrumb-current">Orders</span>
          </nav>
          <div className="seller-topbar-right">
            <div className="seller-topbar-user">
              <span className="seller-topbar-user-name">{typeof window !== "undefined" ? (localStorage.getItem("ecoloop_fullName") || "Buyer") : "Buyer"}</span>
            </div>
            <AvatarMenu accountPath="/buyer/account" variant="seller-topbar" />
          </div>
        </header>

        <div className="buyer-orders-page">
          <h1 className="buyer-orders-title">My Orders</h1>
          <p className="buyer-orders-desc">Track and manage your committed material pickups and order history.</p>

          {error && <div className="register-form-errors" role="alert">{error}</div>}

          <div className="buyer-pickups">
            <div className="buyer-pickups-header">
              <div>
                <h3 className="buyer-pickups-title">Pending Orders</h3>
                <p className="buyer-pickups-desc">Orders not yet confirmed or in progress.</p>
              </div>
            </div>
            <div className="buyer-table-wrap">
              <table className="buyer-table">
                <thead>
                  <tr>
                    <th>MATERIAL</th>
                    <th>QUANTITY</th>
                    <th>SELLER</th>
                    <th>LOCATION</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="buyer-table-empty">Loading…</td></tr>
                  ) : pending.length === 0 ? (
                    <tr><td colSpan={5} className="buyer-table-empty">No pending orders.</td></tr>
                  ) : (
                    pending.map((row) => (
                      <tr key={row.id}>
                        <td>{row.material}</td>
                        <td>{row.quantity}</td>
                        <td>
                          <span className="buyer-table-seller">{row.seller}</span>
                          <Stars value={row.rating} />
                        </td>
                        <td>{row.location}</td>
                        <td><span className="buyer-table-status buyer-table-status-pending">Pending</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="buyer-pickups">
            <div className="buyer-pickups-header">
              <div>
                <h3 className="buyer-pickups-title">Awaiting Delivery</h3>
                <p className="buyer-pickups-desc">Orders accepted and awaiting pickup/delivery.</p>
              </div>
            </div>
            <div className="buyer-table-wrap">
              <table className="buyer-table">
                <thead>
                  <tr>
                    <th>MATERIAL</th>
                    <th>QUANTITY</th>
                    <th>SELLER</th>
                    <th>LOCATION</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="buyer-table-empty">Loading…</td></tr>
                  ) : awaiting.length === 0 ? (
                    <tr><td colSpan={5} className="buyer-table-empty">No orders awaiting delivery.</td></tr>
                  ) : (
                    awaiting.map((row) => (
                      <tr key={row.id}>
                        <td>{row.material}</td>
                        <td>{row.quantity}</td>
                        <td>
                          <span className="buyer-table-seller">{row.seller}</span>
                          <Stars value={row.rating} />
                        </td>
                        <td>{row.location}</td>
                        <td><span className="buyer-table-status buyer-table-status-accepted">Awaiting Delivery</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="buyer-pickups">
            <div className="buyer-pickups-header">
              <div>
                <h3 className="buyer-pickups-title">Completed Orders</h3>
                <p className="buyer-pickups-desc">Your completed order history.</p>
              </div>
            </div>
            <div className="buyer-table-wrap">
              <table className="buyer-table">
                <thead>
                  <tr>
                    <th>MATERIAL</th>
                    <th>QUANTITY</th>
                    <th>SELLER</th>
                    <th>LOCATION</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="buyer-table-empty">Loading…</td></tr>
                  ) : completed.length === 0 ? (
                    <tr><td colSpan={5} className="buyer-table-empty">No completed orders yet.</td></tr>
                  ) : (
                    completed.map((row) => (
                      <tr key={row.id}>
                        <td>{row.material}</td>
                        <td>{row.quantity}</td>
                        <td>
                          <span className="buyer-table-seller">{row.seller}</span>
                          <Stars value={row.rating} />
                        </td>
                        <td>{row.location}</td>
                        <td><span className="buyer-table-status buyer-table-status-completed">Completed</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="buyer-orders-summary">
            <div className="buyer-orders-summary-card">
              <span className="buyer-orders-summary-label">Total Spend (all time)</span>
              <span className="buyer-orders-summary-value">
                {loading ? "—" : `₦${Math.round(totalSpend).toLocaleString()}`}
              </span>
            </div>
            <div className="buyer-orders-summary-card">
              <span className="buyer-orders-summary-label">Active orders</span>
              <span className="buyer-orders-summary-value">{loading ? "—" : activeCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
