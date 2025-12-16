import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function ReportsPage({ onAction }) {
  const baseData = {
    title: 'Reports',
    description: 'Concise financial and operational reports',
    stats: [
      { label: 'P&L latest', value: 'Nov draft', chip: 'Finance' },
      { label: 'Ops KPIs', value: 'Updated daily' },
      { label: 'Board pack', value: 'Due Friday', delta: 'In progress' },
    ],
    sections: [
      {
        title: 'Key reports',
        items: [
          { title: 'Monthly P&L', subtitle: 'Revenue, COGS, margins', value: 'Ready to review', status: 'Finance' },
          { title: 'Ops dashboard', subtitle: 'SLAs, tickets, uptime', value: 'Live', status: 'Ops' },
          { title: 'Growth update', subtitle: 'Trials, payback, CAC', value: 'Draft', status: 'Marketing' },
        ],
      },
      {
        title: 'Exports',
        description: 'CSV · Excel · PDF',
        items: [
          { title: 'Last 30 days', subtitle: 'Auto-refreshed daily', value: 'Download' },
          { title: 'Quarter to date', subtitle: 'Includes adjustments', value: 'Download' },
        ],
      },
    ],
  }

  const [sections, setSections] = useState(baseData.sections)
  const [open, setOpen] = useState(false)

  const handleAdd = (item) => {
    setSections((prev) => {
      const next = [...prev]
      const tags = item.tags ? item.tags.split(',').map((t) => t.trim()).filter(Boolean) : undefined
      next[0] = {
        ...next[0],
        items: [
          {
            title: item.title,
            subtitle: item.subtitle,
            value: item.value,
            trend: item.trend,
            status: item.status,
            ...(tags ? { tags } : {}),
          },
          ...next[0].items,
        ],
      }
      return next
    })
    setOpen(false)
  }

  return (
    <>
      <PageLayout
        {...baseData}
        sections={sections}
        onAction={onAction}
        onAdd={() => setOpen(true)}
        onExport={() => onAction?.('export')}
      />
      <AddModal
        open={open}
        title='Add report'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

