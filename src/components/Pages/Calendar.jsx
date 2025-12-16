import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function CalendarPage({ onAction }) {
  const baseData = {
    title: 'Calendar',
    description: 'Team schedule, deadlines, and campaign launches',
    stats: [
      { label: 'Events this week', value: '14' },
      { label: 'Launches', value: '3', chip: 'Go-live' },
      { label: 'Reviews', value: '5', delta: '+1' },
    ],
    sections: [
      {
        title: 'Upcoming',
        items: [
          { title: 'Marketing launch', subtitle: 'Tue · 10:00 · GTM ready', value: 'Owner: Rana', status: 'Ready' },
          { title: 'Q4 finance review', subtitle: 'Wed · 14:00', value: 'Owner: Khaled', status: 'Slides' },
          { title: 'Product sync', subtitle: 'Thu · 12:00', value: 'Owner: Mariam', status: 'Agenda' },
        ],
      },
      {
        title: 'Reminders',
        items: [
          { title: 'Renew CDN contract', subtitle: 'Due in 5 days', value: 'Legal review', status: 'Pending' },
          { title: 'Security training', subtitle: 'All staff · next week', value: 'RSVP 64%', trend: '+6%' },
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
        title='Add calendar item'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

