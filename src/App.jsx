import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardOverview from "./pages/DashboardOverview";
import OrdersManagement from "./pages/OrdersManagement";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/orders" element={<OrdersManagement />} />
      </Routes>
    </Router>
  );
};

export default App;
