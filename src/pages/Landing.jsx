import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Landing = () => {
  const navigate = useNavigate();
  
  const navigateToonboarding = () => {
    navigate("/onboarding");
  }
  const navigateToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div
      className="relative h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <Navbar />
      <div className="flex flex-col justify-center items-center h-full bg-black/50">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center">
          Meet. Match. Travel.
        </h1>
        <p className="text-lg md:text-xl mb-8 text-center max-w-xl">
          Connect with fellow travelers, plan trips together, and explore the
          world safely with Travio.
        </p>
        <div className="flex space-x-4">
          <button onClick={navigateToonboarding} className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold">
            Onboarding
          </button>
          <button onClick={navigateToDashboard} className="border border-yellow-400 hover:bg-yellow-400/20 px-6 py-3 rounded-full font-semibold">
            Skip to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
