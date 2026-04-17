import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { StatCard } from '@/components/cards/KPICard'
import { FilterBar, SelectFilter } from '@/components/filters/FilterBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTableState } from '@/hooks/useTableState'
import { getInitials, useAvatarColor } from '@/hooks/useAvatarColor'
import { USERS_DATA, USER_STATS } from '@/data/mockData'
import { Download, Plus, MoreVertical } from 'lucide-react'

const ROLE_OPTIONS = [
  { id: 'all', label: 'All Roles' },
  { id: 'admin', label: 'Admin' },
  { id: 'editor', label: 'Editor' },
  { id: 'viewer', label: 'Viewer' },
]

const STATUS_OPTIONS = [
  { id: 'all', label: 'Any Status' },
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
]

/**
 * User Management page
 */
export default function UserManagement() {
  const { paginatedData, handlePageChange, currentPage, totalPages } = useTableState(USERS_DATA)
  const [filters, setFilters] = useState({
    role: 'all',
    status: 'all',
  })

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }))
  }

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-indigo-100 text-indigo-700',
      editor: 'bg-blue-100 text-blue-700',
      viewer: 'bg-slate-100 text-slate-700',
    }
    return colors[role] || colors.viewer
  }

  return (
    <>
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-8">
          {/* Page Header */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                User Management
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Manage organization members, roles, and access permissions.
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Invite New User
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-6">
            <StatCard label="Total Users" value="1,248" trend="+23%" trendType="positive" />
            <StatCard label="Active Now" value="412" trend="Online" />
            <StatCard label="Admin Seats" value="24 / 50" trend="48% Used" />
            <StatCard label="Pending Invites" value="18" trend="Awaiting" />
          </div>

          {/* Filter Bar */}
          <FilterBar>
            <SelectFilter
              label="All Roles"
              options={ROLE_OPTIONS}
              value={filters.role}
              onChange={(val) => handleFilterChange('role', val)}
            />
            <SelectFilter
              label="Any Status"
              options={STATUS_OPTIONS}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <Button variant="outline" className="ml-auto gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </FilterBar>

          {/* Users Table */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                    Email Address
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                    Last Login
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((user, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                    {/* Name with Avatar */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold text-sm ${useAvatarColor(user.name)}`}
                        >
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.title}</p>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded px-2.5 py-0.5 text-xs font-semibold uppercase ${getRoleBadgeColor(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`}
                        />
                        <span className="text-sm font-medium text-slate-900 capitalize">
                          {user.status}
                        </span>
                      </div>
                    </td>

                    {/* Last Login */}
                    <td className="px-6 py-4 text-sm text-slate-600">{user.lastLogin}</td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-center">
                      <button className="inline-flex items-center justify-center p-2 hover:bg-slate-100 rounded-lg">
                        <MoreVertical className="h-4 w-4 text-slate-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
              <div className="text-sm text-slate-600">
                Showing <span className="font-bold text-slate-900">1</span> to
                <span className="font-bold text-slate-900"> {paginatedData.length}</span> of
                <span className="font-bold text-slate-900"> 1,248</span> results
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="rounded-lg p-2 hover:bg-white disabled:opacity-50"
                >
                  ←
                </button>

                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`h-8 w-8 rounded-lg text-sm font-bold ${
                      currentPage === page
                        ? 'bg-indigo-600 text-white'
                        : 'hover:bg-white text-slate-900'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="rounded-lg p-2 hover:bg-white disabled:opacity-50"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
