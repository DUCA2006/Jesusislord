import { Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Discover from "./pages/Discover.jsx";
import SignIn from "./pages/SignIn.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import Settings from "./pages/Settings.jsx";
import Transactions from "./pages/Transactions.jsx";
import Notifications from "./pages/Notifications.jsx";
import CreatorProfile from "./pages/CreatorProfile.jsx";
import SupportFlow from "./pages/SupportFlow.jsx";
import Help from "./pages/Help.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/discover" element={<Discover />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/help" element={<Help />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/:username/support" element={<SupportFlow />} />
      <Route path="/:username" element={<CreatorProfile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
