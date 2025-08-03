import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import ArchitectureDesign from "./components/ArchitectureDesign";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminDashboard from "./components/dashboard/AdminDashboard";
import ConstructorDashboard from "./components/dashboard/ConstructorDashboard";
import ProtectedRoute from "./components/ProtectedRoute"; // ✅ Correct path
import EditProfile from "./components/Profile/editprofile"; // ✅ Correct path

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <ArchitectureDesign />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Loader />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<HomePage />} />

        {/* Admin Protected Route */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["9"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Constructor Protected Route */}
        <Route
          path="/constructor-dashboard"
          element={
            <ProtectedRoute allowedRoles={["1"]}>
              <ConstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute allowedRoles={["1"]}>
              <EditProfile />
            </ProtectedRoute>
          }
        />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
