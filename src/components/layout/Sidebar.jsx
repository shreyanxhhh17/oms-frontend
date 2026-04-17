import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { NAV_ICONS } from '@/config/icons'
import { Settings, LogOut, Plus } from 'lucide-react'

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', href: '/', icon: 'dashboard' },
  { id: 'orders', label: 'Orders', href: '/orders', icon: 'orders' },
  { id: 'bom', label: 'BOM', href: '/bom', icon: 'bom' },
  { id: 'users', label: 'User Management', href: '/users', icon: 'users' },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-50 border-r border-slate-200 flex flex-col">
      {/* Logo section */}
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">Monolith ERP</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Enterprise Suite
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.icon]
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.id}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white border-r-2 border-indigo-600 text-indigo-600'
                    : 'text-slate-700 hover:bg-slate-100'
                )}
              >
                {Icon && <Icon className="h-5 w-5" />}
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Bottom actions */}
      <div className="border-t border-slate-200 p-3 space-y-2">
        <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors">
          <Plus className="h-4 w-4" />
          New Entry
        </button>
        <button className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
