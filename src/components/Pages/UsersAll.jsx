import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function UsersAll({ onAction }) {
  const baseData = {
    title: 'Users Directory',
    description: 'User directory with segments and permissions',
    stats: [
      { label: 'Total users', value: '24,380', delta: '+420 this week' },
      { label: 'Active 30d', value: '8,920', delta: '+5%' },
      { label: 'Churn risk', value: '4.2%', delta: '-0.3%' },
    ],
    sections: [
      {
        title: 'Segments',
        items: [
          { title: 'Power users', subtitle: 'Sessions > 15 / week', value: '1,240', trend: '+3%' },
          { title: 'New signups', subtitle: 'Last 7 days', value: '1,980', trend: '+12%' },
          { title: 'Dormant', subtitle: 'No login in 45 days', value: '2,410', trend: '-4%' },
        ],
      },
      {
        title: 'Recent signups',
        items: [
          { title: 'Sara Mostafa', subtitle: 'Growth · Cairo', value: 'Active', status: 'Verified' },
          { title: 'Omar Ali', subtitle: 'Finance · Riyadh', value: 'Pending invite', status: 'Invited' },
          { title: 'Hind Al QA', subtitle: 'Ops · Dubai', value: 'Active', status: 'Verified' },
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
        title='Add user'
        pageType='users-all-users'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

