import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";
import { registerUser } from "../services/authApi";
import { setAuthSession } from "../utils/auth";
import { getFriendlyMessage } from "../utils/errorMessages";
import { useToast } from "../contexts/ToastContext";
import { REGISTER_SUCCESS } from "../utils/successMessages";
import * as yup from "yup";

const IconPerson = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const IconEnvelope = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const IconLock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const IconLockOpen = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
  </svg>
);

// Each error is a string, initially empty
const initialErrors = { fullName: "", email: "", password: "", confirmPassword: "", agreeTerms: "", userType: "" };

// For mapping backend errors as before
function getUserFriendlyMessage(rawMessage, field) {
  const msg = (rawMessage || "").toLowerCase();
  if (field === "email" || msg.includes("email")) {
    if (msg.includes("already") || msg.includes("exists") || msg.includes("taken")) return "This email is already registered. Please sign in or use a different email.";
    if (msg.includes("invalid") || msg.includes("valid")) return "Please enter a valid email address.";
  }
  if (field === "name" || msg.includes("name")) {
    if (msg.includes("required")) return "Full name is required.";
    if (msg.includes("length") || msg.includes("short")) return "Please enter your full name.";
  }
  if (field === "password" || msg.includes("password")) {
    if (msg.includes("match") || msg.includes("confirm")) return "Passwords do not match.";
    if (msg.includes("length") || msg.includes("6") || msg.includes("minimum")) return "Password must be at least 6 characters.";
    if (msg.includes("uppercase") || msg.includes("capital")) return "Password must include at least one capital letter.";
    if (msg.includes("lowercase") || msg.includes("lower")) return "Password must include at least one lowercase letter.";
    if (msg.includes("special") || msg.includes("symbol") || msg.includes("character")) return "Password must include at least one special character (e.g. ! @ # $).";
    if (msg.includes("required")) return "Password is required.";
  }
  if (field === "confirmPassword") return "Passwords do not match. Please confirm your password.";
  if (field === "role" || msg.includes("role")) return "Please select whether you are a Buyer or Seller/Producer.";
  if (msg.includes("terms")) return "You must agree to the Terms and Conditions.";
  if (msg.includes("409") || msg.includes("conflict")) return "This email is already registered. Please sign in or use a different email.";
  if (msg.includes("403") || msg.includes("forbidden")) return "Registration isn't available right now. If this keeps happening, please contact support.";
  return getFriendlyMessage(null, rawMessage);
}

// ------------- Yup schema ------------- //
const validationSchema = yup.object({
  fullName: yup.string().trim().required("Full name is required."),
  email: yup
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Email address is required."),
  userType: yup.string().oneOf(["buyer", "seller"], "Please select Buyer or Seller/Producer.").required("Please select Buyer or Seller/Producer."),
  password: yup
    .string()
    .required("Password is required.")
    .min(6, "Password must be at least 6 characters.")
    .matches(/[A-Z]/, "Password must include at least one capital letter.")
    .matches(/[a-z]/, "Password must include at least one lowercase letter.")
    .matches(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, "Password must include at least one special character (e.g. ! @ # $)."),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords do not match.")
    .required("Please confirm your password."),
  agreeTerms: yup.bool().oneOf([true], "You must agree to the Terms and Conditions."),
});

// ------------- The Component ------------- //
function Register() {
  const navigate = useNavigate();
  const showToast = useToast();

  // One piece of state representing the whole form
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    userType: "", // 'buyer' or 'seller'
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState(initialErrors);
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // --- Input Change Handler --- //
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Update form state
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Reset error only for this field (and global error)
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
  };

  // --- Button handler for userType --- //
  const handleUserTypeSelect = (type) => {
    setForm((prev) => ({ ...prev, userType: type }));
    setErrors((prev) => ({ ...prev, userType: "" }));
    setApiError("");
  };

  // --- Validate the form using Yup --- //
  const validate = async () => {
    try {
      await validationSchema.validate(form, { abortEarly: false });
      setErrors(initialErrors);
      return true;
    } catch (err) {
      if (err.inner && Array.isArray(err.inner)) {
        // Compose errors by field
        const errorMap = { ...initialErrors };
        err.inner.forEach((e) => {
          if (e.path && !errorMap[e.path]) errorMap[e.path] = e.message;
        });
        setErrors(errorMap);
      }
      return false;
    }
  };

  // --- On submit --- //
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    const isValid = await validate();
    if (!isValid) return;

    setSubmitting(true);
    try {
      const name = form.fullName.trim();
      const type = form.userType === "buyer" ? "buyer" : "seller";
      const username = name.toLowerCase().replace(/\s+/g, "");
      
      const data = await registerUser({
        name,
        email: form.email.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        userType: type,
        username: username || form.email.trim().toLowerCase().split("@")[0],
        termsAccepted: form.agreeTerms,
      });
      
      setAuthSession(data.token, data.user);
      showToast(REGISTER_SUCCESS);
      const path = type === "buyer" ? "/buyer/dashboard" : "/seller/dashboard";
      setTimeout(() => navigate(path), 800);
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : "Registration failed.";
      setApiError(getUserFriendlyMessage(rawMessage));
      if (err.details && Array.isArray(err.details)) {
        const nextErrs = { ...initialErrors };
        err.details.forEach((d) => {
          const field = d.field;
          const friendlyMsg = getUserFriendlyMessage(d.message || "", field);
          if (field === "name") nextErrs.fullName = friendlyMsg;
          else if (field === "email") nextErrs.email = friendlyMsg;
          else if (field === "password") nextErrs.password = friendlyMsg;
          else if (field === "confirmPassword") nextErrs.confirmPassword = friendlyMsg;
          else if (field === "role") nextErrs.userType = friendlyMsg;
          else if (field === "agreeTerms" || field === "termsAccepted") nextErrs.agreeTerms = friendlyMsg;
        });
        setErrors((prev) => ({ ...prev, ...nextErrs }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="register-page">
        <div className="auth-card-container">
          <div className="register-page-left">
            <Link to="/" className="register-logo">
              <img src={ecoLoopLogo} alt="EcoLoop" />
            </Link>
            <div className="register-hero">
              <h1 className="register-headline">Turn Waste into Opportunity</h1>
              <p className="register-desc">
                Connect, trade, and grow sustainably with verified eco-businesses. Join the world's most trusted circular economy marketplace.
              </p>
            </div>
            <p className="register-footer">
              © 2026 EcoLoop Inc. • <Link to="/privacy">Privacy Policy</Link>
            </p>
          </div>
        </div>

        <div className="auth-card-container">
          <div className="register-page-right">
            <div className="register-card">
              <h2 className="register-card-title">Create Account</h2>
              <p className="register-card-subtitle">Join EcoLoop today</p>

              <form className="register-form" onSubmit={handleSubmit} noValidate>
                {(Object.values(errors).some(Boolean) || apiError) && (
                  <div className="register-form-errors" role="alert">
                    {apiError || "Please correct the errors below and try again."}
                  </div>
                )}
                <label className="register-field">
                  <span className="register-field-label">Full Name</span>
                  <span className="register-input-wrap">
                    <span className="register-input-icon" aria-hidden="true"><IconPerson /></span>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={form.fullName}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? "register-fullName-error" : undefined}
                    />
                  </span>
                  {errors.fullName && <span id="register-fullName-error" className="register-field-error">{errors.fullName}</span>}
                </label>

                <label className="register-field">
                  <span className="register-field-label">Email Address</span>
                  <span className="register-input-wrap">
                    <span className="register-input-icon" aria-hidden="true"><IconEnvelope /></span>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "register-email-error" : undefined}
                    />
                  </span>
                  {errors.email && <span id="register-email-error" className="register-field-error">{errors.email}</span>}
                </label>

                <div className="register-field">
                  <span className="register-field-label">I am a...</span>
                  <div className="register-type-toggle">
                    <button
                      type="button"
                      className={`register-type-btn ${form.userType === "buyer" ? "register-type-btn-active" : ""}`}
                      onClick={() => handleUserTypeSelect("buyer")}
                    >
                      Buyer
                    </button>
                    <button
                      type="button"
                      className={`register-type-btn ${form.userType === "seller" ? "register-type-btn-active" : ""}`}
                      onClick={() => handleUserTypeSelect("seller")}
                    >
                      Seller/Producer
                    </button>
                  </div>
                  {errors.userType && <span className="register-field-error">{errors.userType}</span>}
                </div>

                <div className="register-field">
                  <span className="register-field-label">Password</span>
                  <p className="register-password-hint" aria-live="polite">
                    Must include: a capital letter, a lowercase letter, and a special character (e.g. ! @ # $).
                  </p>
                  <span className="register-input-wrap">
                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowPassword((p) => !p);
                      }}
                      title={showPassword ? "Hide password" : "Show password"}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <IconLockOpen /> : <IconLock />}
                    </button>
                    <input
                      id="register-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.password}
                      aria-describedby={errors.password ? "register-password-error" : undefined}
                    />
                  </span>
                  {errors.password && <span id="register-password-error" className="register-field-error">{errors.password}</span>}
                </div>

                <div className="register-field">
                  <span className="register-field-label">Confirm Password</span>
                  <span className="register-input-wrap">
                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowConfirmPassword((p) => !p);
                      }}
                      title={showConfirmPassword ? "Hide password" : "Show password"}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <IconLockOpen /> : <IconLock />}
                    </button>
                    <input
                      id="register-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={handleInputChange}
                      aria-invalid={!!errors.confirmPassword}
                      aria-describedby={errors.confirmPassword ? "register-confirmPassword-error" : undefined}
                    />
                  </span>
                  {errors.confirmPassword && <span id="register-confirmPassword-error" className="register-field-error">{errors.confirmPassword}</span>}
                </div>

                <label className="register-field register-terms-wrap">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    className="register-terms-checkbox"
                    aria-describedby="register-terms-desc"
                    checked={form.agreeTerms}
                    onChange={handleInputChange}
                    aria-invalid={!!errors.agreeTerms}
                  />
                  <span id="register-terms-desc" className="register-terms-label">
                    I agree to the <Link to="/terms" className="register-terms-link">Terms and Conditions</Link>
                  </span>
                </label>
                {errors.agreeTerms && <span className="register-field-error register-field-error-checkbox">{errors.agreeTerms}</span>}

                <button type="submit" className="register-submit" disabled={submitting}>
                  {submitting ? "Creating account…" : "Create Account"}
                </button>
              </form>

              <p className="register-signin">
                Already have an account? <Link to="/login" className="register-signin-link">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
