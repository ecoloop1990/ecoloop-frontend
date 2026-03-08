import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";
import AvatarMenu from "../components/AvatarMenu";
import NotificationsBell from "../components/NotificationsBell";

const IconGrid9 = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="10" y="3" width="5" height="5" rx="0.5"/><rect x="17" y="3" width="4" height="5" rx="0.5"/><rect x="3" y="10" width="5" height="5" rx="0.5"/><rect x="10" y="10" width="5" height="5" rx="0.5"/><rect x="17" y="10" width="4" height="5" rx="0.5"/><rect x="3" y="17" width="5" height="4" rx="0.5"/><rect x="10" y="17" width="5" height="4" rx="0.5"/><rect x="17" y="17" width="4" height="4" rx="0.5"/></svg>
);
const IconBox = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
);
const IconList = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
);
const IconArrows = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7"/><path d="M17 7H7v10"/></svg>
);
const IconMessage = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);
const IconBarChart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
);
const IconGear = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
);
const IconBell = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
);
const IconCamera = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
);
const IconFile = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
);
const IconLightbulb = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>
);
const IconArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
);

const STEPS = [
  { num: 1, label: "Upload" },
  { num: 2, label: "Quantity" },
  { num: 3, label: "Price" },
  { num: 4, label: "Scan" },
  { num: 5, label: "Review" },
];

const STEPS_MANUAL = [
  { num: 1, label: "Upload" },
  { num: 2, label: "Quantity" },
  { num: 3, label: "Price" },
  { num: 4, label: "Review" },
];

function getFullNameAndInitials() {
  const fullName = typeof window !== "undefined" ? (localStorage.getItem("ecoloop_fullName") || "Producer") : "Producer";
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const initials = parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : (fullName.trim()[0] || "P").toUpperCase();
  return { fullName, initials };
}

const QUANTITY_PATH = "/seller/create-listing/material-details";

const isManualMode = () => typeof sessionStorage !== "undefined" && sessionStorage.getItem("ecoloop_create_listing_manual") === "true";

export default function CreateListing() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [isImage, setIsImage] = useState(true);
  const [previewLoading, setPreviewLoading] = useState(false);
  const { fullName, initials } = getFullNameAndInitials();
  const isManual = isManualMode();
  const steps = isManual ? STEPS_MANUAL : STEPS;

  useEffect(() => {
    if (previewUrl || fileName) return;
    try {
      const saved = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("ecoloop_create_listing_upload") : null;
      if (saved) {
        setPreviewUrl(saved);
        setFileName("Uploaded image");
        setIsImage(true);
      }
    } catch (_) {}
  }, [previewUrl, fileName]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setShowUploadError(false);
    setPreviewUrl(null);
    const type = (file.type || "").toLowerCase();
    const isImageByType = type.startsWith("image/");
    const isImageByExt = /\.(jpe?g|png|gif|webp|bmp)$/i.test(file.name);
    const isImg = isImageByType || isImageByExt;
    setIsImage(isImg);

    if (!isImg) {
      setFileName(null);
      setPreviewLoading(false);
      e.target.value = "";
      return;
    }

    setFileName(file.name);
    setPreviewLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewLoading(false);
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
        try {
          sessionStorage.setItem("ecoloop_create_listing_upload", reader.result);
        } catch (_) {}
      }
    };
    reader.onerror = () => {
      setPreviewLoading(false);
      setPreviewUrl(null);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const clearFile = (e) => {
    e?.stopPropagation();
    setPreviewUrl(null);
    setFileName(null);
    setPreviewLoading(false);
    try {
      sessionStorage.removeItem("ecoloop_create_listing_upload");
    } catch (_) {}
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const canContinue = Boolean(previewUrl || fileName);
  const [showUploadError, setShowUploadError] = useState(false);

  const handleContinue = () => {
    if (canContinue) {
      setShowUploadError(false);
      navigate(QUANTITY_PATH);
    } else {
      setShowUploadError(true);
    }
  };

  return (
    <div className="seller-layout seller-layout-create">
      <aside className="producer-sidebar seller-sidebar-white">
        <Link to="/" className="producer-sidebar-logo">
          <img src={ecoLoopLogo} alt="EcoLoop" />
        </Link>
        <nav className="producer-sidebar-nav">
          <Link to="/seller/dashboard" className="producer-nav-item">
            <IconGrid9 /> <span>Dashboard</span>
          </Link>
          <Link to="/seller/inventory" className="producer-nav-item">
            <IconBox /> <span>Inventory</span>
          </Link>
          <Link to="/seller/listings" className="producer-nav-item">
            <IconList /> <span>Listings</span>
          </Link>
          <Link to="/seller/transactions" className="producer-nav-item">
            <IconArrows /> <span>Transactions</span>
          </Link>
          <Link to="/seller/messages" className="producer-nav-item">
            <IconMessage /> <span>Messages</span>
          </Link>
          <Link to="/seller/account" className="producer-nav-item">
            <IconGear /> <span>Account Settings</span>
          </Link>
        </nav>
      </aside>

      <div className="seller-main-wrap seller-main-wrap-gray">
        <header className="seller-topbar seller-topbar-gray seller-topbar-with-breadcrumb">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/seller/dashboard">Dashboard</Link>
            <span className="breadcrumb-sep">&gt;</span>
            <Link to="/seller/create-listing">Create Listing</Link>
            <span className="breadcrumb-sep">&gt;</span>
            <span className="breadcrumb-current">Upload</span>
          </nav>
          <div className="seller-topbar-right">
            <NotificationsBell />
            <div className="seller-topbar-user">
              <span className="seller-topbar-user-name">{fullName}</span>
            </div>
            <AvatarMenu accountPath="/seller/account" variant="seller-topbar" />
          </div>
        </header>

        <main className="create-listing-content">
          <h1 className="create-listing-title">Create New Listing</h1>
          <p className="create-listing-subtitle">Upload your material details to connect with verified recyclers.</p>

          <div className="create-listing-stepper">
            {steps.map((step, i) => {
              const isCurrent = i === 0;
              const circle = (
                <div className={`create-listing-step-circle ${isCurrent ? "create-listing-step-circle-active" : ""}`}>
                  {step.num}
                </div>
              );
              const label = (
                <span className={`create-listing-step-label ${isCurrent ? "create-listing-step-label-active" : ""}`}>
                  {step.label}
                </span>
              );
              const to =
                step.num === 2
                  ? QUANTITY_PATH
                  : step.num === 3
                    ? "/seller/create-listing/price"
                    : step.num === 4
                      ? (isManual ? "/seller/create-listing/review" : "/seller/create-listing/scan")
                      : step.num === 5
                        ? "/seller/create-listing/review"
                        : null;
              const linkDisabled = step.num === 2 && !canContinue;
              return (
                <div key={step.num} className="create-listing-step">
                  {to ? (
                    <Link
                      to={to}
                      className={"create-listing-step-link" + (linkDisabled ? " create-listing-step-link-disabled" : "")}
                      onClick={(e) => linkDisabled && e.preventDefault()}
                      aria-disabled={linkDisabled}
                    >
                      {circle}
                      {label}
                    </Link>
                  ) : (
                    <>
                      {circle}
                      {label}
                    </>
                  )}
                  {i < steps.length - 1 && <div className="create-listing-step-line" />}
                </div>
              );
            })}
          </div>

          <div className="create-listing-card">
            <h2 className="create-listing-card-title">Step 1: Upload Material</h2>
            <div
              className="create-listing-upload-zone"
              onClick={() => !previewUrl && !fileName && fileInputRef.current?.click()}
              onKeyDown={(e) => e.key === "Enter" && !previewUrl && !fileName && fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Upload image"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="create-listing-file-input"
                onChange={handleFileChange}
                aria-hidden
              />
              {previewLoading ? (
                <p className="create-listing-upload-text">Loading preview…</p>
              ) : previewUrl && isImage ? (
                <div className="create-listing-preview-inner">
                  <img src={previewUrl} alt="Upload preview" className="create-listing-preview-img create-listing-preview-img-in-box" />
                </div>
              ) : fileName && !isImage ? (
                <div className="create-listing-preview-file create-listing-preview-file-in-box">
                  <IconFile />
                  <span className="create-listing-preview-filename">{fileName}</span>
                </div>
              ) : (
                <>
                  <IconCamera />
                  <p className="create-listing-upload-text">Upload image of material</p>
                  <p className="create-listing-upload-hint">Images only: JPG, PNG, GIF, WebP up to 10MB</p>
                </>
              )}
              <div className="create-listing-upload-zone-actions">
                <button type="button" className="create-listing-choose-btn" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                  <IconFile /> {previewUrl || fileName ? "Change file" : "Choose File"}
                </button>
                {(previewUrl || fileName) && (
                  <button type="button" className="create-listing-remove-btn" onClick={(e) => { e.stopPropagation(); clearFile(e); }}>
                    Remove
                  </button>
                )}
              </div>
            </div>
            <div className="create-listing-tips">
              <span className="create-listing-tips-icon">
                <IconLightbulb />
              </span>
              <p className="create-listing-tips-text">Tips for better visibility / Capture the material in natural lighting and show the scale.</p>
            </div>
          </div>

          {showUploadError && (
            <div className="register-form-errors create-listing-field-errors" role="alert">
              Please upload an image to continue.
            </div>
          )}
          <p className="material-details-support">
            Need help with your listing? <Link to="/#contact" className="material-details-support-link">Contact EcoLoop Support</Link>
          </p>
          <div className="create-listing-actions">
            <button
              type="button"
              className="btn btn-primary create-listing-dashboard-btn"
              onClick={handleContinue}
            >
              Continue to Quantity <IconArrowRight />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
