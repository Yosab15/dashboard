import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function Massages({ onAction }) {
  const baseData = {
    title: 'Messages',
    description: 'Inbox, conversations, and customer satisfaction tracking',
    stats: [
      { label: 'Open', value: '48', delta: '+6 today' },
      { label: 'SLA breach risk', value: '3', chip: 'Attention' },
      { label: 'CSAT', value: '4.5 / 5' },
    ],
    sections: [
      {
        title: 'Inboxes',
        items: [
          { title: 'Support', subtitle: 'Email + chat', value: '32 open', status: 'Queued' },
          { title: 'Sales', subtitle: 'Website + WhatsApp', value: '9 open', status: 'Routing' },
          { title: 'Priority', subtitle: 'VIP & escalations', value: '7 open', status: 'Urgent' },
        ],
      },
      {
        title: 'Recent threads',
        items: [
          { title: 'Delayed shipment', subtitle: 'Lama · 12m ago', value: 'Awaiting courier', status: 'In progress' },
          { title: 'Payment failure', subtitle: 'Adel · 20m ago', value: 'Investigating', status: 'Open' },
          { title: 'Feature request', subtitle: 'Nour · 35m ago', value: 'Logged', status: 'Noted' },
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
      next[1] = {
        ...next[1],
        items: [
          {
            title: item.title,
            subtitle: item.subtitle,
            value: item.value,
            trend: item.trend,
            status: item.status,
            ...(tags ? { tags } : {}),
          },
          ...next[1].items,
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
        title='Add message'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

