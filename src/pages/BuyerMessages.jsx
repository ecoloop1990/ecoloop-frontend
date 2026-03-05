import { Link } from "react-router-dom";
import { useState } from "react";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";
import AvatarMenu from "../components/AvatarMenu";

const IconGrid9 = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="10" y="3" width="5" height="5" rx="0.5"/><rect x="17" y="3" width="4" height="5" rx="0.5"/><rect x="3" y="10" width="5" height="5" rx="0.5"/><rect x="10" y="10" width="5" height="5" rx="0.5"/><rect x="17" y="10" width="4" height="5" rx="0.5"/><rect x="3" y="17" width="5" height="4" rx="0.5"/><rect x="10" y="17" width="5" height="4" rx="0.5"/><rect x="17" y="17" width="4" height="4" rx="0.5"/></svg>
);
const IconOrder = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
);
const IconBag = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
);
const IconMessagePlus = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="12" y1="7" x2="12" y2="13"/></svg>
);
const IconGear = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
);
const IconSearch = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
);
const IconBell = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
);
const IconMessage = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);

const IconPaperclip = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
);
const IconSmile = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
);
const IconSend = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
);

const SAMPLE_CONVS = [
  { id: 1, name: "GreenTech Manufacturing", last: "Pickup confirmed for Wednesday 10 AM", time: "10:45 AM", unread: 1 },
  { id: 2, name: "CleanStream Industries", last: "Shared updated CO2 savings report", time: "Yesterday", unread: 0 },
  { id: 3, name: "EcoPack Solutions", last: "Requested invoice copy for last order", time: "2 days ago", unread: 0 },
];

export default function BuyerMessages() {
  const [selectedId, setSelectedId] = useState(SAMPLE_CONVS[0]?.id ?? null);
  const selected = SAMPLE_CONVS.find((c) => c.id === selectedId) || SAMPLE_CONVS[0];

  return (
    <div className="messages-layout">
      <aside className="buyer-sidebar messages-sidebar">
        <Link to="/" className="buyer-sidebar-logo">
          <img src={ecoLoopLogo} alt="Eco loop" />
        </Link>
        <nav className="buyer-sidebar-nav">
          <Link to="/buyer/dashboard" className="buyer-nav-item">
            <IconGrid9 /> <span>Dashboard</span>
          </Link>
          <Link to="/buyer/orders" className="buyer-nav-item">
            <IconOrder /> <span>Orders</span>
          </Link>
          <Link to="/marketplace" className="buyer-nav-item">
            <IconBag /> <span>Marketplace</span>
          </Link>
          <Link to="/buyer/messages" className="buyer-nav-item buyer-nav-item-active">
            <IconMessage /> <span>Messages</span>
          </Link>
          <Link to="/buyer/account" className="buyer-nav-item">
            <IconGear /> <span>Account Settings</span>
          </Link>
        </nav>
      </aside>

      <div className="messages-main">
        <header className="buyer-topbar messages-topbar">
          <div className="messages-breadcrumb">
            <span>Buyer &gt; Messages</span>
          </div>
          <div className="messages-topbar-actions">
            <button type="button" className="messages-icon-btn" aria-label="Search">
              <IconSearch />
            </button>
            <button type="button" className="messages-icon-btn" aria-label="Notifications">
              <IconBell />
            </button>
            <AvatarMenu accountPath="/buyer/account" variant="buyer-topbar" />
          </div>
        </header>

        <main className="messages-content">
          <section className="messages-list-pane">
            <div className="messages-list-header">
              <h1 className="messages-title">Messages</h1>
              <button type="button" className="messages-new-btn">
                <IconMessagePlus /> New Message
              </button>
            </div>
            <div className="messages-search-wrap">
              <IconSearch />
              <input type="search" placeholder="Search conversations" className="messages-search-input" />
            </div>
            <ul className="messages-conv-list">
              {SAMPLE_CONVS.map((c) => (
                <li
                  key={c.id}
                  className={`messages-conv-item ${selectedId === c.id ? "selected" : ""} ${c.unread ? "unread" : ""}`}
                  onClick={() => setSelectedId(c.id)}
                >
                  <div className="messages-conv-avatar messages-conv-avatar-blue" aria-hidden="true">
                    {c.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="messages-conv-main">
                    <div className="messages-conv-top">
                      <span className="messages-conv-name">{c.name}</span>
                      <span className="messages-conv-time">{c.time}</span>
                    </div>
                    <div className="messages-conv-bottom">
                      <span className="messages-conv-last">{c.last}</span>
                      {c.unread > 0 && <span className="messages-conv-badge">{c.unread}</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="messages-thread-pane">
            {selected ? (
              <>
                <header className="messages-thread-header">
                  <div className="messages-thread-info">
                    <div className="messages-thread-avatar messages-conv-avatar-blue" aria-hidden="true">
                      {selected.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="messages-thread-name">{selected.name}</h2>
                      <p className="messages-thread-sub">Conversation about recent orders and pickups</p>
                    </div>
                  </div>
                </header>

                <div className="messages-thread-body">
                  <div className="messages-bubble-row from-them">
                    <div className="messages-bubble">
                      <p>Hi, your pickup for industrial HDPE is confirmed for Wednesday at 10 AM.</p>
                      <span className="messages-bubble-meta">Today, 10:42 AM</span>
                    </div>
                  </div>
                  <div className="messages-bubble-row from-me">
                    <div className="messages-bubble">
                      <p>Perfect, thank you. Our warehouse team will be ready.</p>
                      <span className="messages-bubble-meta">Today, 10:44 AM</span>
                    </div>
                  </div>
                </div>

                <footer className="messages-thread-footer">
                  <button type="button" className="messages-thread-attach-btn" aria-label="Attach file">
                    <IconPaperclip />
                  </button>
                  <input type="text" className="messages-thread-input" placeholder="Write a message..." />
                  <button type="button" className="messages-thread-emoji-btn" aria-label="Add emoji">
                    <IconSmile />
                  </button>
                  <button type="button" className="messages-thread-send-btn" aria-label="Send message">
                    <IconSend />
                  </button>
                </footer>
              </>
            ) : (
              <div className="messages-thread-empty">
                <div className="messages-thread-empty-icon">
                  <IconMessage />
                </div>
                <h2>No conversation selected</h2>
                <p>Select a seller on the left to view and reply to messages about your orders.</p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

