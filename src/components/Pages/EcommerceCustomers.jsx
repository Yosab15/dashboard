import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function EcommerceCustomers({ onAction }) {
  const baseData = {
    title: 'Customers',
    description: 'Purchase behavior, segments, and lifetime value',
    stats: [
      { label: 'Active customers', value: '9,420', delta: '+6%' },
      { label: 'AOV', value: '$86.40', delta: '+$3.10' },
      { label: 'LTV', value: '$312', delta: '+$11' },
    ],
    sections: [
      {
        title: 'Segments',
        items: [
          { title: 'Loyal (3+ orders)', subtitle: 'CAC recouped in 21d', value: '2,180', trend: '+8%' },
          { title: 'First-time buyers', subtitle: 'Need nurture', value: '3,940', trend: '+5%' },
          { title: 'High value', subtitle: 'AOV > $150', value: '1,010', trend: '+2%' },
        ],
      },
      {
        title: 'Engagement',
        items: [
          { title: 'Email open rate', subtitle: 'Flows + campaigns', value: '39%', trend: '+4%' },
          { title: 'SMS click rate', subtitle: 'Winback journeys', value: '7.4%', trend: '+1.2%' },
          { title: 'CSAT', subtitle: 'Post-purchase survey', value: '4.6 / 5', trend: '+0.2' },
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
        title='Add customer segment'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

