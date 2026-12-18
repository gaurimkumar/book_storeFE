import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Books from "./pages/Books";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";
import PNF from "./pages/PNF";
import Career from "./pages/Career";
import { useState } from "react";
import Loader from "./components/Loader";
import { Bounce, ToastContainer } from "react-toastify";
import SingleBook from "./pages/SingleBook";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentCancel from "./components/PaymentCancel";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminSidebar from "./admin/components/AdminSidebar";
import AdminUsers from "./admin/pages/AdminUsers";
import AdminBooks from "./admin/pages/AdminBooks";

function App() {
  const [loading, setLoading] = useState(true);

  setTimeout(() => {
    setLoading(false);
  }, 7000);

  return (
    <>
      <Routes>
        <Route path="/" element={loading ? <Loader /> : <Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/books" element={<Books />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/payment-success" element={<PaymentSuccess/>} />
         <Route path="/payment-cancel" element={<PaymentCancel/>} />
        <Route path="/register" element={<Auth isFromRegister={true} />} />
        <Route path="/:id/book" element={<SingleBook/>}/>
        <Route path="/*" element={<PNF />} />


        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/sidebar" element={<AdminSidebar />} />
         <Route path="/admin-users" element={<AdminUsers />} />
          <Route path="/admin-books" element={<AdminBooks />} />

      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}

export default App;
