import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ImageCarousel from "./components/home";
import AdultsPage from "./components/Adults";
import KidsPage from "./components/Kids";
import AboutUs from "./components/AboutUs";
import UserProvider from "./context/UserContext";
import AccountPage from "./components/Account";

function App() {
  return (
    <UserProvider>

      <BrowserRouter>
      {/* Global Navbar */}
      <Navbar />

      {/* Routing */}
      <Routes>
        {/* Redirect root → /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Home page */}
        <Route path="/home" element={<ImageCarousel />} />

        {/* Other pages */}
        <Route path="/Account" element={<AccountPage />} />
        <Route path="/kids" element={<KidsPage />} />
        <Route path="/adults" element={<AdultsPage />} />
        <Route path="/about" element={<AboutUs />} />


        {/* 404 Page */}
        <Route path="*" element={<div className="p-6 text-white">Page Not Found</div>} />
      </Routes>
    </BrowserRouter>

    </UserProvider>
  );
}

export default App;
