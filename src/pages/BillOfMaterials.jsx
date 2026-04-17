import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { StatCard } from '@/components/cards/KPICard'
import { OrdersTable, Pagination } from '@/components/table/OrdersTable'
import { FilterBar, SelectFilter, AdvancedFiltersButton } from '@/components/filters/FilterBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTableState, useFilters } from '@/hooks/useTableState'
import { BOM_DATA } from '@/data/mockData'
import { INVENTORY_STATUS_OPTIONS, DATE_RANGE_OPTIONS, REGION_OPTIONS } from '@/config/constants'
import { Download, Plus, Eye, Trash2 } from 'lucide-react'

/**
 * Bill of Materials page - Materials and components inventory
 */
export default function BillOfMaterials() {
  const { paginatedData, handlePageChange, currentPage, totalPages } = useTableState(BOM_DATA)
  const { filters, handleFilterChange } = useFilters({
    status: 'all',
    dateRange: 'last30',
    region: 'all',
  })

  const TABLE_COLUMNS = [
    { id: 'id', label: 'Material ID' },
    { id: 'material', label: 'Material' },
    { id: 'category', label: 'Category' },
    { id: 'quantity', label: 'Quantity', align: 'right' },
    { id: 'unit', label: 'Unit' },
    { id: 'status', label: 'Status' },
  ]

  const getStatusVariant = (status) => {
    const variants = {
      'in-stock': 'paid',
      'low-stock': 'pending',
      'critical': 'cancelled',
      'out-of-stock': 'cancelled',
    }
    return variants[status.toLowerCase().replace(' ', '-')] || 'default'
  }

  const renderTableRow = (item, idx) => (
    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
      <td className="px-6 py-4">
        <input type="checkbox" className="rounded border-slate-300" />
      </td>
      <td className="px-6 py-4 text-sm font-bold text-indigo-600">
        {item.id}
      </td>
      <td className="px-6 py-4 text-sm font-medium text-slate-900">
        {item.material}
      </td>
      <td className="px-6 py-4 text-sm text-slate-600">{item.category}</td>
      <td className="px-6 py-4 text-right text-sm font-bold text-slate-900">
        {item.quantity}
      </td>
      <td className="px-6 py-4 text-sm text-slate-600">{item.unit}</td>
      <td className="px-6 py-4">
        <Badge variant={getStatusVariant(item.status)}>
          {item.status}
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

  const totalInventoryValue = paginatedData.reduce((acc, item) => {
    return acc + item.quantity
  }, 0)

  return (
    <>
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-8">
          {/* Page Header */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Bill of Materials
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Manage materials, components, and inventory for production.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Material
              </Button>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar>
            <SelectFilter
              label="Status"
              options={INVENTORY_STATUS_OPTIONS}
              value={filters.status}
              onChange={(val) => handleFilterChange('status', val)}
            />
            <SelectFilter
              label="Date Range"
              options={DATE_RANGE_OPTIONS}
              value={filters.dateRange}
              onChange={(val) => handleFilterChange('dateRange', val)}
            />
            <AdvancedFiltersButton />
          </FilterBar>

          {/* BOM Table */}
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
                {paginatedData.map((item, idx) => renderTableRow(item, idx))}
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
            <StatCard label="Total Materials" value={BOM_DATA.length} trend="In Inventory" />
            <StatCard label="Low Stock Items" value="3" trend="Requires Action" />
            <StatCard label="Avg. Unit Cost" value="$156.40" trend="This Month" />
            <StatCard label="Suppliers Active" value="5" trend="All Verified" />
          </div>
        </div>
      </main>
    </>
  )
}
