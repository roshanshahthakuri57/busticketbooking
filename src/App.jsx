import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./pages/components/Nav";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Product from "./pages/ProductAdd";
import AdminCreate from "./pages/AdminCreate";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/ProductAdd" element={<Product />} />
          <Route path="/admin-create" element={<AdminCreate />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
