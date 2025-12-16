import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function UsersRoles({ onAction }) {
  const baseData = {
    title: 'Roles & Permissions',
    description: 'Manage permissions, access levels, and approval policies',
    stats: [
      { label: 'Roles', value: '12' },
      { label: 'Pending requests', value: '4', delta: '+2' },
      { label: 'Approvers', value: '7', chip: 'Owners' },
    ],
    sections: [
      {
        title: 'Key roles',
        items: [
          { title: 'Admin', subtitle: 'Full access to billing & users', value: '7 members', status: 'Locked' },
          { title: 'Manager', subtitle: 'Edit dashboards, export data', value: '14 members', status: 'Auto-review' },
          { title: 'Analyst', subtitle: 'Read-only, schedule exports', value: '21 members', status: 'Open' },
        ],
      },
      {
        title: 'Access requests',
        items: [
          { title: 'Upgrade Ahmad to Admin', subtitle: 'Needs billing + API', value: 'Awaiting approval', status: 'High' },
          { title: 'Viewer seats for Support team', subtitle: '12 licenses', value: 'Ready to grant', status: 'Medium' },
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
        title='Add role or request'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

