import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function EcommerceProducts({ onAction }) {
  const baseData = {
    title: 'Products',
    description: 'Catalog management, stock health, and top sellers',
    stats: [
      { label: 'Live SKUs', value: '1,248', delta: '+32' },
      { label: 'Out of stock', value: '37', delta: '-6' },
      { label: 'New drafts', value: '18', chip: 'Pending' },
      { label: 'Return rate', value: '2.1%', delta: '-0.4%' },
    ],
    sections: [
      {
        title: 'Top performers',
        items: [
          { title: 'Noise-cancelling headphones', subtitle: 'Electronics', value: '$48k', trend: '+12%' },
          { title: 'Smartwatch Pro', subtitle: 'Wearables', value: '$32k', trend: '+7%' },
          { title: 'Ergo chair', subtitle: 'Office', value: '$21k', trend: '+5%' },
        ],
      },
      {
        title: 'Inventory watchlist',
        items: [
          { title: '4K Monitor', subtitle: 'Low stock · 14 units', value: 'Reorder', status: 'Urgent' },
          { title: 'USB-C Hub', subtitle: 'Backordered · arrives Wed', value: 'In transit' },
          { title: 'Laptop Stand', subtitle: 'Overstocked · 480 units', value: 'Promote', trend: '-2%' },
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
        title='Add product highlight'
        pageType='e-commerce-products'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

