import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import LandingPageCard1 from "../components/LandingPageCard1";
import ChallengeSection from "../components/ChallengeSection";
import HowItWorksSection from "../components/HowItWorksSection";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import FooterSection from "../components/FooterSection";
import { getAuthToken, getAuthUser } from "../utils/auth";

function LandingPage() {
  const token = getAuthToken();
  const user = getAuthUser();
  const isBuyer = (user?.userType ?? user?.role) === "buyer";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (token && user) {
    return <Navigate to={isBuyer ? "/buyer/dashboard" : "/seller/dashboard"} replace />;
  }

  return (
    <>
      <Navbar />
      <LandingPageCard1 />
      <ChallengeSection />
      <HowItWorksSection />
      <ServicesSection />
      <ContactSection />
      <FooterSection />
    </>
  );
}

export default LandingPage;
