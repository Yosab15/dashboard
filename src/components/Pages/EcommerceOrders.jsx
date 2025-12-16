import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function EcommerceOrders({ onAction }) {
  const baseData = {
    title: 'Orders',
    description: 'Order status, shipping, and returns handling',
    stats: [
      { label: 'Open orders', value: '1,120', delta: '+5%' },
      { label: 'Shipped', value: '780', delta: '+4%' },
      { label: 'Pending fulfillment', value: '190', chip: 'Pick & Pack' },
      { label: 'Returns', value: '24', delta: '-3%' },
    ],
    sections: [
      {
        title: "Today's pipeline",
        items: [
          { title: 'Express', subtitle: 'Same-day · 132 orders', value: 'On track', status: 'Green' },
          { title: 'Standard', subtitle: '2-4 days · 614 orders', value: 'Minor delays', status: 'Amber' },
          { title: 'International', subtitle: 'Customs · 62 orders', value: 'Check docs', status: 'Review' },
        ],
      },
      {
        title: 'Returns & exchanges',
        items: [
          { title: 'Quality issues', subtitle: '7 cases · avg $62', value: 'Investigate', trend: '+2' },
          { title: 'Size swaps', subtitle: '12 cases', value: 'Auto-approve', trend: '-1' },
          { title: 'Courier damage', subtitle: '3 cases', value: 'Claim filed', status: 'In progress' },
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
        title='Add order update'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

