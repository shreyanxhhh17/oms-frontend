import React from 'react'
import { ArrowRight, Check, Zap, BarChart3, FileText, AlertCircle, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

/**
 * Landing page - Marketing page for OMS platform
 */
export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-200">
        <div className="text-2xl font-bold text-slate-900">OMS</div>
        <div className="flex items-center gap-8">
          <a href="#features" className="text-slate-600 hover:text-slate-900">Features</a>
          <a href="#workflow" className="text-slate-600 hover:text-slate-900">Workflow</a>
          <a href="#why" className="text-slate-600 hover:text-slate-900">Why OMS</a>
          <Link to="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link to="/signup">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Order Management <span className="text-indigo-600">for Manufacturing</span>
            </h1>
            <p className="text-lg text-slate-600">
              A specialized architectural solution to streamline your manufacturing lifecycle—from Bill of Materials to Final Payments. Manage orders, POs, and invoices in one curated workspace.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/signup">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-6 text-base">
                  Get Started
                </Button>
              </Link>
              <Button variant="outline" className="px-6 py-6 text-base">
                View Demo
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop"
                alt="Manufacturing facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-8 py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm font-semibold text-indigo-600 mb-3">ABOUT OMS</div>
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Architected for Efficiency</h2>
          <p className="text-lg text-slate-600 max-w-3xl">
            OMS Project was born from the need to replace fragmented manual processes with a singular, monolithic source of truth. We reduce manual data entry by 60%, allowing your engineering and procurement teams to focus on quality rather than spreadsheets. Our system ensures every part in your BOM is accounted for, every PO is tracked, and every invoice is settled with surgical precision.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-3 text-center">Precision Features</h2>
          <p className="text-center text-slate-600 mb-12 text-lg">
            Modular components designed for complex workflows.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Order Management */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-8 w-8 text-indigo-600" />
                <h3 className="text-2xl font-bold text-slate-900">Order Management</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Track the entire lifecycle of manufacturing orders from initial request to final delivery with real-time status updates.
              </p>
              <a href="#" className="text-indigo-600 font-semibold flex items-center gap-2 hover:gap-3 transition">
                Explore Module <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* BOM Engine */}
            <div className="bg-indigo-600 rounded-lg p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="h-8 w-8" />
                <h3 className="text-2xl font-bold">BOM Engine</h3>
              </div>
              <p className="mb-6 opacity-90">
                Deep hierarchical Bill of Materials with intelligent component linking and inventory alignment.
              </p>
              <a href="#" className="inline-flex items-center gap-2 font-semibold hover:gap-3 transition">
                Learn More <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Purchase Orders */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="h-8 w-8 text-indigo-600" />
                <h3 className="text-2xl font-bold text-slate-900">Purchase Orders</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Automated PO generation based on BOM requirements and platform vendor lists.
              </p>
            </div>

            {/* Invoice & Payment */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-8 w-8 text-indigo-600" />
                <h3 className="text-2xl font-bold text-slate-900">Invoice & Payment</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Reconcile purchase orders with invoices and track payment schedules with precision.
              </p>
            </div>

            {/* Advanced Reports */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 hover:shadow-lg transition">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="h-8 w-8 text-indigo-600" />
                <h3 className="text-2xl font-bold text-slate-900">Advanced Reports</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Gain insights into production bottlenecks, vendor performance, and financial health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="px-8 py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-3 text-center">The Monolithic Workflow</h2>
          <p className="text-center text-slate-600 mb-12">
            Five integrated steps to modernize your manufacturing operations.
          </p>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {[
              { step: 1, title: 'Create Order', desc: 'Define order details and requirements' },
              { step: 2, title: 'Generate BOM', desc: 'Auto-generate Bills of Materials' },
              { step: 3, title: 'Purchase', desc: 'Create and manage purchase orders' },
              { step: 4, title: 'Invoice', desc: 'Track and reconcile invoices' },
              { step: 5, title: 'Payment', desc: 'Process payments and settle accounts' },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900 text-center">{item.title}</h3>
                <p className="text-sm text-slate-600 text-center max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section id="why" className="px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Why Choose OMS?</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { icon: Zap, title: 'Significant Time Savings', desc: 'Automate workflows reduce redundant administration tasks.' },
                { icon: AlertCircle, title: 'Error Reduction', desc: 'Eliminate human entry errors through system-wide data validation.' },
                { icon: TrendingUp, title: 'Real-time Tracking', desc: 'Monitor every stage of production and procurement instantly.' },
                { icon: Check, title: 'Centralized System', desc: 'A single platform for all manufacturing operations data.' },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <item.icon className="h-6 w-6 text-indigo-600 mt-1" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* System Status Card */}
            <div className="bg-slate-50 rounded-lg p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">System Status</h3>
              <div className="space-y-4">
                {[
                  { name: 'Order Fulfilled', percent: 100, color: 'bg-indigo-600' },
                  { name: 'BOM Processing', percent: 85, color: 'bg-indigo-600' },
                  { name: 'Invoicing', percent: 75, color: 'bg-indigo-600' },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-slate-900">{item.name}</span>
                      <span className="text-sm text-slate-600">{item.percent}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`${item.color} h-2 rounded-full transition-all`}
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-white rounded border border-slate-200">
                <div className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-semibold text-green-600">ACTIVE</span>
                </div>
                <p className="text-xs text-slate-600 mt-2">Secure Infrastructure - 99.9% Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-16 bg-gradient-to-r from-indigo-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl font-bold mb-4">Ready to Modernize Your Manufacturing?</h2>
          <p className="text-xl opacity-90 mb-8">
            Join the OMS project and experience a cleaner, more efficient way to manage your enterprise orders.
          </p>
          <Link to="/signup">
            <Button className="bg-white text-indigo-600 hover:bg-slate-50 px-8 py-3 text-lg font-semibold">
              Get Access Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-8 py-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">© 2024 Order Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
