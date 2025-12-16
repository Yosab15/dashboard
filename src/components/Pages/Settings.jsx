import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function SettingsPage({ onAction }) {
  const baseData = {
    title: 'Settings',
    description: 'Preferences, integrations, and security policies',
    stats: [
      { label: 'Active integrations', value: '14', chip: 'API' },
      { label: 'Seats used', value: '37 / 50', delta: '+2' },
      { label: '2FA coverage', value: '92%', delta: '+1%' },
    ],
    sections: [
      {
        title: 'Workspace',
        items: [
          { title: 'Branding', subtitle: 'Logo, colors, domain', value: 'Completed' },
          { title: 'Regions & timezones', subtitle: 'MENA + EU', value: 'Configured' },
          { title: 'Notifications', subtitle: 'Email · Slack · SMS', value: 'Custom', trend: '+2 rules' },
        ],
      },
      {
        title: 'Security',
        items: [
          { title: 'SSO / SAML', subtitle: 'Azure AD connected', value: 'On', status: 'Enforced' },
          { title: 'Audit logs', subtitle: 'Retention 180d', value: 'On', status: 'Tracking' },
          { title: 'Backups', subtitle: 'Nightly · multi-region', value: 'Healthy', status: 'Verified' },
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
        title='Add setting'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

