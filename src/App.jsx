import React from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import BillOfMaterials from './pages/BillOfMaterials'
import UserManagement from './pages/UserManagement'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'

/**
 * Layout wrapper that includes sidebar
 */
function Layout() {
  return (
    <div className="flex h-screen w-full bg-slate-50">
      <Sidebar />
      <div className="ml-64 flex flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}

/**
 * Main App component with routing
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages - no sidebar */}
        <Route path="/landing" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected pages with sidebar */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/bom" element={<BillOfMaterials />} />
          <Route path="/users" element={<UserManagement />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
