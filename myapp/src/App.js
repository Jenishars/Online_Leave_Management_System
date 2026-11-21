import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeRegister from "./pages/EmployeeRegister";
import AdminLogin from "./pages/AdminLogin";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminApproval from "./pages/AdminApproval";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee-login" element={<EmployeeLogin />} />
         <Route path="/employee-register" element={<EmployeeRegister />} />
        <Route path="/admin-login" element={<AdminLogin />} />
         <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
          <Route path="/admin-approval" element={<AdminApproval />} />
      </Routes>
    </Router>
  );
}

export default App;
