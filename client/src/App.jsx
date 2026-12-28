import { Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import RelationshipPage from "./pages/relationship/RelationshipPage";
import Logout from "./pages/Logout";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/about" element={<About />} />

      {/* Protected pages render through ProtectedRoute's Outlet. */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/relationship" element={<RelationshipPage />} />
      </Route>
    </Routes>
  );
}

export default App;
