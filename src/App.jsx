// src/App.jsx
import { Routes, Route } from "react-router-dom";

// Layouts
import ProtectedRoute from "./routes/ProtectedRoute";
import SidebarLayout from "./layouts/SidebarLayout";   // ⬅️ NEW
import PublicLayout from "./layouts/PublicLayout";

// Public pages
import HomePage from "./pages/public/HomePage";
import LoginPage from "./pages/public/LoginPage";
import RegisterPage from "./pages/public/RegisterPage";

// Protected pages
import Dashboard from "./pages/protected/Dashboard";
import Profile from "./pages/protected/Profile";
import SearchProfiles from "./pages/protected/SearchProfiles";
import Listings from "./pages/protected/Listings";
import Matches from "./pages/protected/Matches";
import Messages from "./pages/protected/Messages";

export default function App() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* PROTECTED ROUTES */}
      <Route element={<ProtectedRoute />}>

        {/* ⬇️ REPLACE ProtectedLayout WITH SidebarLayout */}
        <Route element={<SidebarLayout />}>

          {/* Shared for all authenticated users */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />

          {/* USER-only pages */}
          <Route path="/searchprofiles" element={<SearchProfiles />} />

          {/* BROKER-only pages */}
          <Route path="/listings" element={<Listings />} />
          <Route path="/matches" element={<Matches />} />

        </Route>
      </Route>

    </Routes>
  );
}
