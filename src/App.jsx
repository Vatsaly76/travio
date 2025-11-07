import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import MyTrips from "./pages/dashboard/MyTrips";
import Explore from "./pages/dashboard/Explore";
import Nearby from "./pages/dashboard/Nearby";
import Community from "./pages/dashboard/Community";
import Profile from "./pages/dashboard/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />        
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard/explore" />} />
          <Route path="my-trips" element={<MyTrips />} />
          <Route path="explore" element={<Explore />} />
          <Route path="nearby" element={<Nearby />} />
          <Route path="community" element={<Community />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
