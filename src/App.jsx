import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Dashboard from './components/Dashboard/Dashboard'
import AnalyticsOverview from './components/Pages/AnalyticsOverview'
import AnalyticsReports from './components/Pages/AnalyticsReports'
import AnalyticsInsights from './components/Pages/AnalyticsInsights'
import UsersAll from './components/Pages/UsersAll'
import UsersRoles from './components/Pages/UsersRoles'
import UsersActivity from './components/Pages/UsersActivity'
import EcommerceProducts from './components/Pages/EcommerceProducts'
import EcommerceOrders from './components/Pages/EcommerceOrders'
import EcommerceCustomers from './components/Pages/EcommerceCustomers'
import Inventory from './components/Pages/Inventory'
import Transactions from './components/Pages/Transactions'
import Massages from './components/Pages/Massages'
import CalendarPage from './components/Pages/Calendar'
import ReportsPage from './components/Pages/Reports'
import SettingsPage from './components/Pages/Settings'
import { AuthProvider, useAuth } from './components/Auth/AuthContext'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'

function AppContent() {
  const { isAuthenticated, isLoading, login, register, logout, user } = useAuth()
  const [authView, setAuthView] = useState('login') // 'login' or 'register'

const [sideBarCollapsed,setSideBarCollapsed]=useState(false); // Start expanded
const[currentPage,setCurrentPage]=useState('Dashboard');
const [toast,setToast]=useState('');
const [activity, setActivity] = useState([]);
const [showActivity, setShowActivity] = useState(true);
const [isDarkMode, setIsDarkMode] = useState(() => {
  const saved = localStorage.getItem('theme')
  if (saved) return saved === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
})

useEffect(() => {
  if (isDarkMode) {
    document.documentElement.classList.add('dark')
    document.body.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    document.body.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}, [isDarkMode])

const toggleTheme = () => setIsDarkMode((prev) => !prev)

const handleAction = (type, pageId) => {
  const actionLabel = type === 'add' ? 'New item' : 'Export triggered'
  const entry = `${actionLabel} on ${pageId}`
  setToast(entry)
  setActivity((prev) => [{ type, page: pageId, message: entry, ts: new Date().toLocaleTimeString() }, ...prev].slice(0, 6))
  setShowActivity(true)
  setTimeout(() => setToast(''), 2500)
  setTimeout(() => setShowActivity(false), 2000)
}

const handleSearch = (query) => {
  const entry = `Searching for "${query}"`
  setToast(entry)
  setActivity((prev) => [{ type: 'search', page: currentPage, message: entry, ts: new Date().toLocaleTimeString() }, ...prev].slice(0, 6))
  setShowActivity(true)
  setTimeout(() => setToast(''), 2500)
  setTimeout(() => setShowActivity(false), 2000)
}

const pageComponents = useMemo(() => ({
  analytics: <AnalyticsOverview onAction={(t)=>handleAction(t,'Analytics')} />,
  'analytics-overview': <AnalyticsOverview onAction={(t)=>handleAction(t,'Analytics Overview')} />,
  'analytics-reports': <AnalyticsReports onAction={(t)=>handleAction(t,'Analytics Reports')} />,
  'analytics-insights': <AnalyticsInsights onAction={(t)=>handleAction(t,'Analytics Insights')} />,
  'users-all-users': <UsersAll onAction={(t)=>handleAction(t,'Users Directory')} />,
  'users-roles': <UsersRoles onAction={(t)=>handleAction(t,'Roles & Permissions')} />,
  'users-activity': <UsersActivity onAction={(t)=>handleAction(t,'User Activity')} />,
  'e-commerce-products': <EcommerceProducts onAction={(t)=>handleAction(t,'Products')} />,
  'e-commerce-orders': <EcommerceOrders onAction={(t)=>handleAction(t,'Orders')} />,
  'e-commerce-customers': <EcommerceCustomers onAction={(t)=>handleAction(t,'Customers')} />,
  inventory: <Inventory onAction={(t)=>handleAction(t,'Inventory')} />,
  transactions: <Transactions onAction={(t)=>handleAction(t,'Transactions')} />,
  massages: <Massages onAction={(t)=>handleAction(t,'Messages')} />,
  calendar: <CalendarPage onAction={(t)=>handleAction(t,'Calendar')} />,
  reports: <ReportsPage onAction={(t)=>handleAction(t,'Reports')} />,
  settings: <SettingsPage onAction={(t)=>handleAction(t,'Settings')} />,
}), [isDarkMode])


  // Show loading screen while checking auth
  if (isLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center'>
        <div className='text-center space-y-4'>
          <div className='w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto'></div>
          <p className='text-slate-600 dark:text-slate-400'>Loading...</p>
        </div>
      </div>
    )
  }

  // Show login/register pages if not authenticated
  if (!isAuthenticated) {
    if (authView === 'register') {
      return (
        <Register
          onRegister={register}
          onSwitchToLogin={() => setAuthView('login')}
        />
      )
    }
    
    return (
      <Login
        onLogin={login}
        onSwitchToRegister={() => setAuthView('register')}
      />
    )
  }

  const handleLogout = () => {
    try {
      // Clear auth data
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      
      // Update state
      logout()
      setAuthView('login')
      
      return { success: true }
    } catch (error) {
      console.error('Logout error:', error)
      return { success: false, error: 'Logout failed' }
    }
  }

  return <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500' >
    <div className='flex flex-col md:flex-row h-screen overflow-hidden'>
      {/* Sidebar */}
      <Sidebar 
        collapsed={sideBarCollapsed}
        onToggle={()=>setSideBarCollapsed(!sideBarCollapsed)}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        user={user}
      />
      
      <div className='flex-1 flex flex-col overflow-hidden relative'>
        {/* header */}
        <Header 
          sideBarcollapsed={sideBarCollapsed}
          onTogglesidebar={()=>setSideBarCollapsed(!sideBarCollapsed)} 
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          onSearch={handleSearch}
          user={user}
          onLogout={handleLogout}
        />
        
        {/* main content */}
        <main className='flex-1 overflow-y-auto bg-transparent'>
          <div className='p-3 sm:p-4 md:p-6 space-y-4 md:space-y-6'>
            {toast && (
              <div className='rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 shadow-sm'>
                {toast}
              </div>
            )}
            {activity.length > 0 && showActivity && (
              <div className='rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 p-4 shadow-sm space-y-2'>
                <div className='flex items-center justify-between'>
                  <p className='text-sm font-semibold text-slate-800 dark:text-slate-100'>Recent actions</p>
                  <span className='text-[11px] text-slate-500 dark:text-slate-400'>{activity.length} items</span>
                </div>
                <div className='space-y-1 max-h-44 overflow-y-auto pr-1'>
                  {activity.map((item, idx) => (
                    <div key={idx} className='flex justify-between text-sm text-slate-700 dark:text-slate-200'>
                      <span className='truncate'>{item.message}</span>
                      <span className='text-[11px] text-slate-500 dark:text-slate-400 ml-3'>{item.ts}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {currentPage === 'Dashboard'
              ? <Dashboard />
              : pageComponents[currentPage] ?? (
                <div className='rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 p-6 text-center text-slate-600 dark:text-slate-300'>
                  This page is being prepared
                </div>
              )}
          </div>
        </main>

      </div>
    </div>
  </div>
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App

