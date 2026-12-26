import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PropertyDetails from "./pages/PropertyDetails";
import Admin from "./pages/Admin";
import Contact from "./pages/Contact";
import Wishlist from "./pages/Wishlist";
import CustomerLogin from "./pages/auth/CustomerLogin";
import AdminLogin from "./pages/auth/AdminLogin";
import Register from "./pages/auth/Register";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import ManageCustomers from "./pages/admin/ManageCustomers";
import ManageInquiries from "./pages/admin/ManageInquiries";
import ForgotPassword from "./pages/auth/ForgotPassword";
import CustomerProfile from "./pages/dashboard/CustomerProfile";
import MyBookings from "./pages/MyBookings";

function App() {
  return (
    <BrowserRouter>
    {/* <Navbar /> */}
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/customer-login" element={<CustomerLogin />}/>
        <Route path="/admin-login" element={<AdminLogin />}/>
        <Route path="/admin-dashboard" element={<AdminDashboard />}/>
        <Route path="/register"element={<Register />}/>
        <Route path="/property/:id" element={<PropertyDetails />}/>
        <Route path="/admin-properties" element={<Admin />}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/wishlist" element={<Wishlist />}/>
        <Route path="/customer-dashboard" element={<CustomerDashboard />}/>
        <Route path="/admin-customers" element={<ManageCustomers />}/>
        <Route path="/admin-inquiries" element={<ManageInquiries />}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/customer-profile" element={<CustomerProfile />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Routes>

      {/* <Footer /> */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
