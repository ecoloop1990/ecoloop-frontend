import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, PublicOnlyRoute } from "./components/ProtectedRoute.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import AboutPage from "./pages/About.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import SignupPage from "./pages/auth/SignupPage.jsx";
import BuyerDashboardPage from "./pages/buyer/BuyerDashboardPage.jsx";
import BuyerMarketplacePage from "./pages/buyer/BuyerMarketplacePage.jsx";
import BuyerTransactionPage from "./pages/buyer/BuyerTransactionPage.jsx";
import BuyerTransactionDetailsPage from "./pages/buyer/BuyerTransactionDetailsPage.jsx";
import SellerDashboardPage from "./pages/seller/SellerDashboardPage.jsx";
import SellerInventoryPage from "./pages/seller/SellerInventoryPage.jsx";
import SellerListingsPage from "./pages/seller/SellerListingsPage.jsx";
import ListingDetailsPage from "./pages/seller/ListingDetailsPage.jsx";
import SellerTransactionPage from "./pages/seller/SellerTransactionPage.jsx";
import SellerTransactionDetailsPage from "./pages/seller/SellerTransactionDetailsPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute role="buyer" />}>
          <Route path="/buyer/dashboard" element={<BuyerDashboardPage />} />
          <Route path="/buyer/marketplace" element={<BuyerMarketplacePage />} />
          <Route path="/buyer/transaction" element={<BuyerTransactionPage />} />
          <Route path="/buyer/transaction/:id" element={<BuyerTransactionDetailsPage />} />
        </Route>

        <Route element={<ProtectedRoute role="seller" />}>
          <Route path="/seller/dashboard" element={<SellerDashboardPage />} />
          <Route path="/seller/inventory" element={<SellerInventoryPage />} />
          <Route path="/seller/listings" element={<SellerListingsPage />} />
          <Route path="/seller/listing/:id" element={<ListingDetailsPage />} />
          <Route path="/seller/transaction" element={<SellerTransactionPage />} />
          <Route path="/seller/transaction/:id" element={<SellerTransactionDetailsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;




