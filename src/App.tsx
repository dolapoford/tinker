import "./App.css";
import {
  Navbar,
  HeroSection,
  HowItWorks,
  FeatureCards,
  ThreatTimeline,
  Footer,
} from "./components";
import Description from "./components/Description";
import Home from "./components/Home";
import HowItWork from "./components/HowItWork";
import SecureIoTLanding from "./components/SecureIoTLanding";
import SecureIoTLandingPage from "./components/SecureIoTLandingPage";

function App() {
  return (
    <div className="bg-background-dark font-display text-white selection:bg-primary/30 min-h-screen">
      <Navbar />
      <Home />
      <Description />
      <HowItWork/>
      <HeroSection />
      <div className="how-it-works-bg">
        <HowItWorks />
        <FeatureCards />
      </div>

      <ThreatTimeline />
      <Footer />
    </div>

   
  );
}

export default App;
