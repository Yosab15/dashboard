import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function AnalyticsOverview({ onAction }) {
  const baseData = {
    title: 'Analytics',
    description: 'Performance indicators, visits and conversions',
    stats: [
      { label: 'Total Visits', value: '182k', delta: '+14% vs last month' },
      { label: 'Conversion Rate', value: '3.9%', delta: '+0.4%' },
      { label: 'Revenue', value: '$128k', delta: '+8.1%' },
      { label: 'Bounce Rate', value: '38%', delta: '-2.3%' },
    ],
    sections: [
      {
        title: 'Top Channels',
        badge: 'Live',
        items: [
          { title: 'Organic Search', subtitle: 'Google, Bing', value: '41%', trend: '+6%' },
          { title: 'Paid Campaigns', subtitle: 'Meta · Google Ads', value: '29%', trend: '+3%' },
          { title: 'Email & CRM', subtitle: 'Newsletters & flows', value: '17%', trend: '+1%' },
        ],
      },
      {
        title: 'Funnel Health',
        description: 'Sessions across key milestones',
        items: [
          { title: 'Product page views', subtitle: 'Avg. time 1m 18s', value: '92k', trend: '+11%' },
          { title: 'Add to cart', subtitle: 'Abandonment 56%', value: '41k', trend: '+4%' },
          { title: 'Checkout started', subtitle: 'Drop-off 22%', value: '28k', trend: '+2%' },
          { title: 'Completed orders', subtitle: 'Refunds 1.8%', value: '18.4k', trend: '+9%' },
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
        title='Add analytics item'
        pageType='analytics-overview'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

