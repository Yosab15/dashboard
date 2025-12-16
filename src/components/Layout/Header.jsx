import { Bell, ChevronDown, Filter, Menu, Moon, Plus, Search, Settings, Sun, LogOut } from 'lucide-react'
import myphoto from '../../assets/2.jpg'
import React, { useState } from 'react'

function Header({sideBarcollapsed, onTogglesidebar, isDarkMode, onToggleTheme, onSearch, user, onLogout}) {
  const [query, setQuery] = useState('')

  const handleSubmit = () => {
    const trimmed = query.trim()
    if (!trimmed) return
    onSearch(trimmed)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className='bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-2 xs:px-3 sm:px-4 py-2 sm:py-3'>
      <div className='flex items-center justify-between w-full'>
        {/* Left section - Brand and menu */}
        <div className='flex items-center flex-1'>
          {/* Always visible menu button */}
          <button 
            className='p-1.5 xs:p-2 mr-1 sm:mr-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800'
            onClick={onTogglesidebar}
            aria-label='Toggle sidebar'
          >
            <Menu className='w-4 h-4 xs:w-5 xs:h-5' />
          </button>
          
          <div className='ml-1 sm:ml-2'>
            <h1 className='text-base xs:text-lg sm:text-xl font-bold text-slate-800 dark:text-white'>Dashboard</h1>
            <p className='hidden xs:block text-[11px] xs:text-xs text-slate-500 dark:text-slate-400'>Welcome back, Yousab!</p>
          </div>
        </div>
        {/* Center section - search - hidden on small screens */}
        <div className='hidden md:flex flex-1 max-w-2xl mx-2 lg:mx-4 xl:mx-6'>
          <div className='relative w-full max-w-xl'>
            <Search className='w-4 h-4 absolute top-1/2 left-3 transform -translate-y-1/2 text-slate-400' />
            <input 
              type="text"
              placeholder='Search for anything...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKey}
              className='w-full pl-10 pr-10 py-2 text-sm sm:text-base bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300'
            />
            <button 
              className='absolute top-1/2 right-2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none'
              onClick={handleSubmit}
              aria-label='Search'
            >
              <Filter className='w-4 h-4' />
            </button>
          </div>
        </div>
        {/* Right section - icons and profile */}
        <div className="flex items-center justify-end space-x-0.5 xs:space-x-1 sm:space-x-0.5 md:space-x-1.5">
          {/* Mobile search button */}
          <button 
            className='md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none'
            aria-label='Search'
            onClick={handleSubmit}
          >
            <Search className='w-5 h-5' />
          </button>
          
          {/* New item button - desktop */}
          <button className='hidden lg:flex items-center space-x-1 py-1 xs:py-1.5 px-2 xs:px-2.5 sm:px-3 bg-gradient-to-l from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800 text-xs xs:text-sm'>
            <Plus className='w-3.5 h-3.5 xs:w-4 xs:h-4'/>
            <span className='text-[11px] xs:text-xs font-medium hidden sm:inline'>New</span>
          </button>
          
          {/* Theme toggle */}
          <button 
            className='p-1.5 xs:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800'
            aria-label='Toggle dark mode'
            onClick={onToggleTheme}
          >
            {isDarkMode ? (
              <Sun className='w-4 h-4 xs:w-5 xs:h-5' />
            ) : (
              <Moon className='w-4 h-4 xs:w-5 xs:h-5' />
            )}
          </button>
          
          {/* Notifications */}
          <div className='relative'>
            <button className='p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800'>
              <Bell className='w-4 h-4 xs:w-5 xs:h-5' />
              <span className='absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px]'>3</span>
            </button>
          </div>
          
          {/* Settings */}
          <button className='hidden xs:block p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800'>
            <Settings className='w-4 h-4 xs:w-5 xs:h-5' />
          </button>
          
          {/* User profile */}
          <div className='flex items-center space-x-1.5 sm:space-x-2 pr-1 sm:pr-2 border-r border-slate-200 dark:border-slate-700'>
            <div className='text-right hidden xs:block'>
              <p className='text-xs xs:text-sm font-medium text-slate-800 dark:text-slate-200'>{user?.name || 'User'}</p>
              <p className='text-[11px] xs:text-xs text-slate-500 dark:text-slate-400'>{user?.role || 'User'}</p>
            </div>
            <div className='relative'>
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt='Profile picture'
                  className='w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full ring-2 ring-blue-500 dark:ring-purple-500 object-cover'
                />
              ) : (
                <div className='w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full ring-2 ring-blue-500 dark:ring-purple-500 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center'>
                  <span className='text-white font-semibold text-xs xs:text-sm'>
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>
              )}
              <span className='absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-slate-900'></span>
            </div>
            <button 
              onClick={onLogout}
              className='hidden xs:flex items-center gap-1 py-1 px-2 text-xs text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors'
              title='Sign out'
            >
              <LogOut className='w-3.5 h-3.5' />
              <span className='hidden sm:inline'>Logout</span>
            </button>
          </div>
          
          {/* Mobile logout button */}
          <button 
            onClick={onLogout}
            className='xs:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-slate-800'
            aria-label='Sign out'
          >
            <LogOut className='w-4 h-4 xs:w-5 xs:h-5' />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header
