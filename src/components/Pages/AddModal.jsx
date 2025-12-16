import React, { useState } from 'react'

function AddModal({ open, title = 'Add item', onClose, onSubmit, pageType = 'default' }) {
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    value: '',
    trend: '',
    status: '',
    tags: '',
    email: '',
    phone: '',
    price: '',
    quantity: '',
    category: '',
    priority: '',
    description: '',
  })

  if (!open) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onSubmit(form)
  }

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4'>
      <div className='w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 space-y-4'>
        <div className='flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>{title}</h3>
          <button
            className='text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
            onClick={onClose}
            aria-label='Close'
          >
            ✕
          </button>
        </div>
        <form className='space-y-3' onSubmit={handleSubmit}>
          {/* Common fields for all types */}
          <div className='space-y-1'>
            <label className='text-sm text-slate-700 dark:text-slate-200'>Title *</label>
            <input
              name='title'
              value={form.title}
              onChange={handleChange}
              className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
              required
            />
          </div>
          
          <div className='space-y-1'>
            <label className='text-sm text-slate-700 dark:text-slate-200'>Description</label>
            <textarea
              name='description'
              value={form.description}
              onChange={handleChange}
              className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
              rows={2}
            />
          </div>

          {/* User Activity specific fields */}
          {(pageType === 'users-activity' || pageType === 'users-all-users') && (
            <>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Email</label>
                  <input
                    name='email'
                    type='email'
                    value={form.email}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Phone</label>
                  <input
                    name='phone'
                    value={form.phone}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
              </div>
              <div className='space-y-1'>
                <label className='text-sm text-slate-700 dark:text-slate-200'>Priority</label>
                <select
                  name='priority'
                  value={form.priority}
                  onChange={handleChange}
                  className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                >
                  <option value=''>Select priority</option>
                  <option value='high'>High</option>
                  <option value='medium'>Medium</option>
                  <option value='low'>Low</option>
                </select>
              </div>
            </>
          )}

          {/* E-commerce specific fields */}
          {(pageType === 'e-commerce-products' || pageType === 'e-commerce-orders' || pageType === 'e-commerce-customers') && (
            <>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Price</label>
                  <input
                    name='price'
                    type='number'
                    step='0.01'
                    value={form.price}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Quantity</label>
                  <input
                    name='quantity'
                    type='number'
                    value={form.quantity}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
              </div>
              <div className='space-y-1'>
                <label className='text-sm text-slate-700 dark:text-slate-200'>Category</label>
                <select
                  name='category'
                  value={form.category}
                  onChange={handleChange}
                  className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                >
                  <option value=''>Select category</option>
                  <option value='electronics'>Electronics</option>
                  <option value='clothing'>Clothing</option>
                  <option value='food'>Food</option>
                  <option value='books'>Books</option>
                  <option value='other'>Other</option>
                </select>
              </div>
            </>
          )}

          {/* Analytics specific fields */}
          {(pageType === 'analytics' || pageType === 'analytics-overview' || pageType === 'analytics-reports' || pageType === 'analytics-insights') && (
            <>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Value</label>
                  <input
                    name='value'
                    value={form.value}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm text-slate-700 dark:text-slate-200'>Trend / Delta</label>
                  <input
                    name='trend'
                    value={form.trend}
                    onChange={handleChange}
                    className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    placeholder="+4% or -2%"
                  />
                </div>
              </div>
            </>
          )}

          {/* Common fields for remaining types */}
          <div className='space-y-1'>
            <label className='text-sm text-slate-700 dark:text-slate-200'>Status</label>
            <input
              name='status'
              value={form.status}
              onChange={handleChange}
              className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='e.g. Active, Shared, Draft'
            />
          </div>
          
          <div className='space-y-1'>
            <label className='text-sm text-slate-700 dark:text-slate-200'>Tags (comma separated)</label>
            <input
              name='tags'
              value={form.tags}
              onChange={handleChange}
              className='w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='tag1, tag2'
            />
          </div>
          <div className='flex justify-end gap-2 pt-1'>
            <button
              type='button'
              onClick={onClose}
              className='px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow'
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddModal



