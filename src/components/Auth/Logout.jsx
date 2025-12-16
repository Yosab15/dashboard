import React, { useState } from 'react'
import { LogOut, Shield, AlertTriangle, CheckCircle } from 'lucide-react'

function Logout({ onLogout, onCancel, user }) {
  const [isLoading, setIsLoading] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleLogout = async () => {
    if (!showConfirm) {
      setShowConfirm(true)
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call for logout
    setTimeout(() => {
      // Clear any stored tokens/user data
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      onLogout()
      setIsLoading(false)
    }, 1000)
  }

  if (!showConfirm) {
    // Initial logout prompt
    return (
      <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4'>
        <div className='w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4'>
          <div className='text-center space-y-3'>
            <div className='mx-auto w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center'>
              <LogOut className='w-6 h-6 text-red-600 dark:text-red-400' />
            </div>
            <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>
              Ready to leave?
            </h3>
            <p className='text-sm text-slate-600 dark:text-slate-400'>
              Are you sure you want to sign out from your account?
            </p>
          </div>
          
          <div className='flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl'>
            <div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center'>
              <span className='text-white font-semibold text-sm'>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium text-slate-900 dark:text-white truncate'>
                {user?.name || 'User'}
              </p>
              <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>
                {user?.email || 'user@example.com'}
              </p>
            </div>
          </div>
          
          <div className='flex gap-3 pt-2'>
            <button
              onClick={onCancel}
              disabled={isLoading}
              className='flex-1 py-2.5 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              disabled={isLoading}
              className='flex-1 py-2.5 px-4 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg'
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Confirmation state
  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4'>
      <div className='w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4'>
        <div className='text-center space-y-3'>
          <div className='mx-auto w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center'>
            <AlertTriangle className='w-6 h-6 text-yellow-600 dark:text-yellow-400' />
          </div>
          <h3 className='text-lg font-semibold text-slate-900 dark:text-white'>
            Confirm Sign Out
          </h3>
          <p className='text-sm text-slate-600 dark:text-slate-400'>
            This will end your current session and you'll need to sign in again to access your account.
          </p>
        </div>

        {/* Security reminder */}
        <div className='flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800'>
          <Shield className='w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0' />
          <div className='text-xs text-blue-800 dark:text-blue-200'>
            <p className='font-medium mb-1'>Security Reminder:</p>
            <ul className='space-y-1 text-blue-700 dark:text-blue-300'>
              <li>• All unsaved work will be lost</li>
              <li>• You'll be redirected to the login page</li>
              <li>• Your session data will be cleared</li>
            </ul>
          </div>
        </div>

        <div className='flex gap-3 pt-2'>
          <button
            onClick={() => setShowConfirm(false)}
            disabled={isLoading}
            className='flex-1 py-2.5 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            Go Back
          </button>
          <button
            onClick={handleLogout}
            disabled={isLoading}
            className='flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg'
          >
            {isLoading ? (
              <>
                <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                Signing out...
              </>
            ) : (
              <>
                <LogOut className='w-4 h-4' />
                Confirm Sign Out
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// Success notification component
function LogoutSuccess() {
  return (
    <div className='fixed top-4 right-4 z-[110] max-w-sm'>
      <div className='bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 shadow-lg'>
        <div className='flex items-start gap-3'>
          <div className='flex-shrink-0'>
            <CheckCircle className='w-5 h-5 text-green-600 dark:text-green-400' />
          </div>
          <div className='flex-1 min-w-0'>
            <h4 className='text-sm font-medium text-green-800 dark:text-green-200'>
              Signed Out Successfully
            </h4>
            <p className='text-xs text-green-700 dark:text-green-300 mt-1'>
              You have been securely logged out of your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Logout, LogoutSuccess }
