import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

import VerifyEmail from "./pages/VerifyEmail";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// User Pages
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Offers from "./pages/Offers";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageServices from "./pages/admin/ManageServices";
import ManageOffers from "./pages/admin/ManageOffers";
import RevenueAnalytics from "./pages/admin/RevenueAnalytics";
import ManageContacts from "./pages/admin/ManageContacts";

import ProtectedRoute from "./components/ProtectedRoute";

// Error
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import OrderDetails from "./pages/OrderDetails";
import BookOrder from "./pages/BookOrder";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import TrackOrder from "./pages/TrackOrder";

function App() {
  return (
    <Routes>
      {/* =========================
          USER WEBSITE
      ========================= */}

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="services" element={<Services />} />

        <Route path="about" element={<About />} />

        <Route path="faq" element={<FAQ />} />

        <Route path="services/:id" element={<ServiceDetails />} />

        <Route path="cart" element={<Cart />} />

        <Route path="checkout" element={<Checkout />} />

        <Route path="dashboard" element={<Dashboard />} />

        <Route path="orders" element={<MyOrders />} />

        <Route path="contact" element={<Contact />} />

        <Route path="profile" element={<Profile />} />

        <Route path="offers" element={<Offers />} />

        <Route path="orders/:id" element={<OrderDetails />} />

        <Route path="track-order/:id" element={<TrackOrder />} />

        <Route path="book-order/:id" element={<BookOrder />} />
      </Route>

      {/* =========================
          AUTH
      ========================= */}

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/verify-email" element={<VerifyEmail />} />

      {/* =========================
          ADMIN PANEL
      ========================= */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="orders" element={<ManageOrders />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="offers" element={<ManageOffers />} />
        <Route path="contacts" element={<ManageContacts />} />
        <Route path="revenue" element={<RevenueAnalytics />} />
      </Route>

      {/* =========================
          404
      ========================= */}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
