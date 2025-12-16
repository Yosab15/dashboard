import React from 'react'
import { Download, Plus } from 'lucide-react'

function PageLayout({ title, description, stats = [], sections = [], actions, onAction = () => {}, onAdd, onExport }) {
  return (
    <div className='space-y-6'>
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
        <div>
          <h2 className='text-xl md:text-2xl font-bold text-slate-900 dark:text-white'>
            {title}
          </h2>
          {description && (
            <p className='text-sm text-slate-600 dark:text-slate-400'>
              {description}
            </p>
          )}
        </div>
        <div className='flex flex-wrap gap-2'>
          {(actions ?? ['Add', 'Export']).map((label, idx) =>
            label === 'Export' ? (
              <button
                key={idx}
                onClick={() => {
                  onAction('export')
                  onExport?.()
                }}
                className='inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'
              >
                <Download className='w-4 h-4' />
                {label}
              </button>
            ) : (
              <button
                key={idx}
                onClick={() => {
                  onAction('add')
                  onAdd?.()
                }}
                className='inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2 text-sm font-semibold text-white shadow-md hover:from-blue-700 hover:to-purple-700 transition-colors'
              >
                <Plus className='w-4 h-4' />
                {label}
              </button>
            )
          )}
        </div>
      </div>

      {stats.length > 0 && (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className='rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 p-4 shadow-sm backdrop-blur'
            >
              <p className='text-sm text-slate-500 dark:text-slate-400'>
                {stat.label}
              </p>
              <div className='flex items-end justify-between mt-2'>
                <p className='text-2xl font-bold text-slate-900 dark:text-white'>
                  {stat.value}
                </p>
                {stat.chip && (
                  <span className='text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200 font-semibold'>
                    {stat.chip}
                  </span>
                )}
              </div>
              {stat.delta && (
                <p
                  className={`text-xs mt-1 font-medium ${
                    stat.delta.startsWith('-')
                      ? 'text-red-500'
                      : 'text-green-500'
                  }`}
                >
                  {stat.delta}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {sections.map((section, idx) => (
        <div
          key={idx}
          className='rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 shadow-sm backdrop-blur p-4 md:p-5 space-y-4'
        >
          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>
                {section.title}
              </h3>
              {section.description && (
                <p className='text-sm text-slate-500 dark:text-slate-400'>
                  {section.description}
                </p>
              )}
            </div>
            {section.badge && (
              <span className='text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'>
                {section.badge}
              </span>
            )}
          </div>
          <div className='divide-y divide-slate-100 dark:divide-slate-800'>
            {section.items.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className='py-3 flex items-start gap-4 justify-between'
              >
                <div className='flex-1 min-w-0'>
                  <p className='text-sm md:text-base font-semibold text-slate-900 dark:text-white'>
                    {item.title}
                  </p>
                  {item.subtitle && (
                    <p className='text-sm text-slate-500 dark:text-slate-400'>
                      {item.subtitle}
                    </p>
                  )}
                  {item.tags && (
                    <div className='flex flex-wrap gap-2 mt-2'>
                      {item.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className='text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className='text-right'>
                  {item.value && (
                    <p className='text-sm md:text-base font-semibold text-slate-900 dark:text-white'>
                      {item.value}
                    </p>
                  )}
                  {item.trend && (
                    <p
                      className={`text-xs font-medium ${
                        item.trend.startsWith('-')
                          ? 'text-red-500'
                          : 'text-green-500'
                      }`}
                    >
                      {item.trend}
                    </p>
                  )}
                  {item.status && (
                    <span className='block text-[11px] mt-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200 font-semibold'>
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default PageLayout

