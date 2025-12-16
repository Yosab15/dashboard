import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function UsersActivity({ onAction }) {
  const baseData = {
    title: 'User Activity',
    description: 'Recent events, sessions, and security updates',
    stats: [
      { label: 'Sessions today', value: '1,042', delta: '+7%' },
      { label: 'Failed logins', value: '23', delta: '-5' },
      { label: 'API tokens', value: '134', chip: 'Active' },
    ],
    sections: [
      {
        title: 'Latest events',
        items: [
          { title: '2FA enabled', subtitle: 'Mona · minutes ago', value: 'Security', status: 'Passed' },
          { title: 'New session from Jeddah', subtitle: 'Chrome · Android', value: 'Session', status: 'New' },
          { title: 'Export triggered', subtitle: 'By Ali · reports.csv', value: 'Data', status: 'Logged' },
        ],
      },
      {
        title: 'Alerts',
        description: 'Customizable alerts',
        items: [
          { title: 'Unusual country access', subtitle: 'Auto-lock after 3x', value: 'Enabled' },
          { title: 'API usage spike', subtitle: 'Notify #platform', value: 'Enabled' },
          { title: 'Password reset flood', subtitle: 'Cooldown for 30m', value: 'Standby' },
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
        title='Add activity'
        pageType='users-activity'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

