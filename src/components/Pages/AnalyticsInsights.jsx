import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function AnalyticsInsights({ onAction }) {
  const baseData = {
    title: 'Insights',
    description: 'Actionable insights generated automatically',
    stats: [
      { label: 'New insights', value: '18', delta: '+5 today' },
      { label: 'Assigned owners', value: '11' },
      { label: 'Resolved', value: '37%', delta: '+9%' },
    ],
    sections: [
      {
        title: 'Highlights',
        items: [
          { title: 'Cart abandonment dropped 6%', subtitle: 'After improving page speed', value: 'Priority: High', status: 'Open' },
          { title: 'Email nurture drives +12% LTV', subtitle: 'Strongest performance in MENA segment', value: 'Priority: Medium', status: 'In review' },
          { title: 'Weekend traffic spike', subtitle: 'Driven by new influencer campaigns', value: 'Priority: Low', status: 'Open' },
        ],
      },
      {
        title: 'Next actions',
        description: 'Short, ready-to-run suggestions',
        items: [
          { title: 'Test a lighter checkout page', subtitle: 'A/B for 7 days', value: 'ETA 1w', trend: '+4% conv.' },
          { title: 'Personalize email by industry', subtitle: 'Based on latest activity', value: 'ETA 3d', trend: '+9% CTR' },
          { title: 'Enable alerts for large swings', subtitle: 'Instant Slack notifications', value: 'Setup' },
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
        onExport={() => onAction?.('export')}
      />
      <AddModal
        open={open}
        title='Add insight'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

