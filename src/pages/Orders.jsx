import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { StatCard } from '@/components/cards/KPICard'
import { OrdersTable, Pagination } from '@/components/table/OrdersTable'
import { FilterBar, SelectFilter, AdvancedFiltersButton } from '@/components/filters/FilterBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTableState, useFilters } from '@/hooks/useTableState'
import { getInitials, useAvatarColor } from '@/hooks/useAvatarColor'
import { ORDERS_DATA, DASHBOARD_STATS } from '@/data/mockData'
import { ORDER_STATUS_OPTIONS, DATE_RANGE_OPTIONS, REGION_OPTIONS } from '@/config/constants'
import { Download, Plus } from 'lucide-react'

/**
 * Orders Management page - Orders table with filters
 */
export default function Orders() {
  const { paginatedData, handlePageChange, currentPage, totalPages } = useTableState(ORDERS_DATA)
  const { filters, handleFilterChange } = useFilters({
    status: 'all',
    dateRange: 'last30',
    region: 'north-america',
  })

  const TABLE_COLUMNS = [
    { id: 'id', label: 'Order ID' },
    { id: 'customer', label: 'Customer' },
    { id: 'date', label: 'Date' },
    { id: 'amount', label: 'Total Amount', align: 'right' },
    { id: 'status', label: 'Status' },
  ]

  const renderTableRow = (order, idx) => (
    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
      <td className="px-6 py-4">
        <input type="checkbox" className="rounded border-slate-300" />
      </td>
      <td className="px-6 py-4 text-sm font-bold text-indigo-600">
        {order.id}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold text-xs ${useAvatarColor(order.customer)}`}
          >
            {getInitials(order.customer)}
          </div>
          <span className="text-sm font-medium text-slate-900">
            {order.customer}
          </span>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-slate-600">{order.date}</td>
      <td className="px-6 py-4 text-right text-sm font-bold text-slate-900">
        {order.amount}
      </td>
      <td className="px-6 py-4">
        <Badge variant={order.status.toLowerCase()}>
          {order.status}
        </Badge>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center justify-center gap-2">
          <button className="rounded-lg p-2 hover:bg-slate-100">
            <Eye className="h-4 w-4 text-slate-600" />
          </button>
          <button className="rounded-lg p-2 hover:bg-slate-100">
            <Trash2 className="h-4 w-4 text-slate-600" />
          </button>
        </div>
      </td>
    </tr>
  )

  return (
    <>
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-8">
          {/* Page Header */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Orders Management
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Manage, track, and fulfill customer transactions across all channels.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Order
              </Button>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar>
            <SelectFilter
              label="Status"
              options={ORDER_STATUS_OPTIONS}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <SelectFilter
              label="Date Range"
              options={DATE_RANGE_OPTIONS}
              value={filters.dateRange}
              onChange={(val) => handleFilterChange('dateRange', val)}
            />
            <SelectFilter
              label="Region"
              options={REGION_OPTIONS}
              value={filters.region}
              onChange={(val) => handleFilterChange('region', val)}
            />
            <AdvancedFiltersButton />
          </FilterBar>

          {/* Orders Table */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  <th className="px-6 py-4">
                    <input type="checkbox" className="rounded border-slate-300" />
                  </th>
                  {TABLE_COLUMNS.map((col) => (
                    <th
                      key={col.id}
                      className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      {col.label}
                    </th>
                  ))}
                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((order, idx) => renderTableRow(order, idx))}
              </tbody>
            </table>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-6">
            <StatCard label="Total Revenue" value="$128,430" trend="+12%" trendType="positive" />
            <StatCard label="Pending Orders" value="42" trend="Attention Req." />
            <StatCard label="Avg. Order Value" value="$312.40" trend="Stable" />
            <StatCard label="Refund Rate" value="1.2%" trend="-0.4%" trendType="positive" />
          </div>
        </div>
      </main>
    </>
  )
}

// Import icons at the end to avoid circular dependencies
import { Eye, Trash2 } from 'lucide-react'
