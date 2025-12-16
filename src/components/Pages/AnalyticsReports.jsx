import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function AnalyticsReports({ onAction }) {
  const baseData = {
    title: 'Analytics Reports',
    description: 'Ready-made reports and monthly archive',
    stats: [
      { label: 'Published this month', value: '12', delta: '+3 new' },
      { label: 'Shared externally', value: '5', chip: 'PDF' },
      { label: 'Avg. read time', value: '3m 42s' },
      { label: 'Alerts triggered', value: '7', delta: '-2' },
    ],
    sections: [
      {
        title: 'Latest Reports',
        badge: 'Auto-refreshed',
        items: [
          { title: 'Growth Summary – Nov', subtitle: 'Traffic, revenue, CAC, LTV', value: 'Ready', status: 'Shared' },
          { title: 'Acquisition Performance', subtitle: 'Channels · cohorts · ROAS', value: 'Updated 2h ago', status: 'Draft' },
          { title: 'Product Engagement', subtitle: 'Retention, DAU/MAU, stickiness', value: 'Ready', status: 'Shared' },
        ],
      },
      {
        title: 'Scheduled Exports',
        description: 'Sync to Looker and Google Sheets',
        items: [
          { title: 'Daily executive digest', subtitle: '08:00 UTC · Email', value: 'Active' },
          { title: 'Ad spend vs revenue', subtitle: 'Hourly · BigQuery', value: 'Active' },
          { title: 'Weekly cohort recap', subtitle: 'Friday · Slack #growth', value: 'Paused' },
        ],
      },
    ],
  }

  const [sections, setSections] = useState(baseData.sections)
  const [open, setOpen] = useState(false)

  const handleAdd = (item) => {
    setSections((prev) => {
      const next = [...prev]
      const tags = item.tags
        ? item.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : undefined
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
        onExport={() => onAction('export')}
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

