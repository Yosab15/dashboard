import React, { useState } from 'react'
import PageLayout from './PageLayout'
import AddModal from './AddModal'

export default function Transactions({ onAction }) {
  const baseData = {
    title: 'Transactions',
    description: 'Payments, transactions, and fraud monitoring',
    stats: [
      { label: 'Processed today', value: '$82,140', delta: '+9%' },
      { label: 'Avg ticket', value: '$74.10' },
      { label: 'Chargebacks', value: '0.6%', delta: '-0.1%' },
    ],
    sections: [
      {
        title: 'Recent payments',
        items: [
          { title: '#98402 · Amex', subtitle: 'Omar · Riyadh', value: '$182.00', status: 'Captured' },
          { title: '#98401 · Mada', subtitle: 'Sara · Jeddah', value: '$64.50', status: 'Captured' },
          { title: '#98399 · Visa', subtitle: 'Huda · Dubai', value: '$420.00', status: 'Review' },
        ],
      },
      {
        title: 'Risk signals',
        items: [
          { title: 'AVS mismatches', subtitle: 'Flagged by checkout', value: '3 today', trend: '+1' },
          { title: '3DS fallbacks', subtitle: 'OTP failures', value: '5', trend: '-2' },
          { title: 'Refund requests', subtitle: 'Manual approvals', value: '17', trend: '+4' },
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
        title='Add transaction'
        onClose={() => setOpen(false)}
        onSubmit={handleAdd}
      />
    </>
  )
}

