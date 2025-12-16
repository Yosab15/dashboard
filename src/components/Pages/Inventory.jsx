import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function Inventory({ onAction }) {
  const baseData = {
    title: 'Inventory',
    description: 'Inventory health, suppliers, and turnover speed',
    stats: [
      { label: 'Units on hand', value: '84,700', delta: '+1.2%' },
      { label: 'Days of cover', value: '32', delta: '+3' },
      { label: 'Reorder alerts', value: '14', chip: 'Watch' },
    ],
    sections: [
      {
        title: 'Reorder queue',
        items: [
          { title: 'Warehouse A', subtitle: 'Electronics · 6 SKUs', value: 'ETA 3d', status: 'In transit' },
          { title: 'Warehouse B', subtitle: 'Home · 4 SKUs', value: 'Awaiting PO', status: 'Pending' },
          { title: '3PL Partner', subtitle: 'Accessories · 3 SKUs', value: 'Dispatched', status: 'Shipped' },
        ],
      },
      {
        title: 'Aging stock',
        items: [
          { title: 'Legacy keyboard', subtitle: '180 days in stock', value: '460 units', trend: '-12%' },
          { title: 'Old router model', subtitle: 'Need promotion bundle', value: '230 units', status: 'Move' },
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
        title='Add inventory item'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

