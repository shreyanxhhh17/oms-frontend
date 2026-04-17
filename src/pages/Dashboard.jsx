import React, { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { KPICard, StatCard } from '@/components/cards/KPICard'
import { LineChart, BarChart } from '@/components/charts/LineChart'
import { OrdersTable, Pagination } from '@/components/table/OrdersTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTableState } from '@/hooks/useTableState'
import { getInitials, useAvatarColor } from '@/hooks/useAvatarColor'
import { DASHBOARD_KPI_DATA, DASHBOARD_STATS, RECENT_ACTIVITY } from '@/data/mockData'
import { Download } from 'lucide-react'

/**
 * Dashboard page - Shows KPIs, charts, and recent activity
 */
export default function Dashboard() {
  const { paginatedData, handlePageChange, currentPage, totalPages } = useTableState(RECENT_ACTIVITY)

  const TABLE_COLUMNS = [
    { id: 'id', label: 'Transaction ID' },
    { id: 'client', label: 'Client' },
    { id: 'amount', label: 'Amount' },
    { id: 'date', label: 'Date' },
    { id: 'status', label: 'Status' },
  ]

  return (
    <>
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="space-y-6 p-8">
          {/* Welcome section */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Dashboard Overview
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Welcome back, here is what's happening with your workspace today.
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Last 30 Days
            </Button>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-3 gap-6">
            {DASHBOARD_KPI_DATA.map((kpi) => (
              <KPICard
                key={kpi.id}
                title={kpi.title}
                value={kpi.value}
                trend={kpi.trend}
                trendType={kpi.trendType}
              />
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <LineChart />
            </div>
            <div>
              <BarChart />
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="rounded-2xl bg-white overflow-hidden">
            <div className="border-b border-slate-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Recent Activity</h2>
              </div>
              <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">
                View All Transactions
              </button>
            </div>

            <table className="w-full">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200">
                  {TABLE_COLUMNS.map((col) => (
                    <th key={col.id} className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((activity, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm font-bold text-indigo-600">
                      {activity.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold text-xs ${useAvatarColor(activity.client)}`}
                        >
                          {activity.client
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-slate-900">
                          {activity.client}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">
                      {activity.amount}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {activity.date}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={activity.status.toLowerCase()}>
                        {activity.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-4 gap-6">
            {DASHBOARD_STATS.map((stat, idx) => (
              <StatCard
                key={idx}
                label={stat.label}
                value={stat.value}
                trend={stat.trend}
                trendType={stat.trendType}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
