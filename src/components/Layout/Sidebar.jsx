import {
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronLeft,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  ShoppingBag,
  Users,
  Zap,
  Plus,
  Camera,
  Menu,
} from 'lucide-react'
import myphoto from '../../assets/2.jpg'
import React, { useState } from 'react'

const menuItems=[
  {
    id:'Dashboard',
    icon: LayoutDashboard,
    label:'Dashboard',
    badge:"new",
  
  },
  {
    id:"analytics",
    icon:BarChart3,
    label:"Analytics",
    submenu:[
      { id:'overview', label:'Overview' },
      { id:'reports', label:'Reports' },
      { id:'insights', label:'Insights' },
    ],
  },
  {
    id:"users",
    icon: Users,
    label:"Users",
    count :"2.4k",
    submenu:[
      { id:'all-users', label:'All Users' },
      {id:'roles', label:'Roles & Permissions' },
      {id:'activity', label:'User Activity' },

    ],

  },
  {
    id:"e-commerce",
    icon:ShoppingBag,
    label:"E-Commerce",
    submenu:[
      { id:'products', label:'Products' },
      { id:'orders', label:'Orders' },
      { id:'customers', label:'Customers' },
    ],

  },
  {
    id:"inventory",
    icon:Package,
    label:"Inventory",
    count:"847",
  },
  {
    id:"transactions",
    icon:CreditCard,
    label:"Transactions",
  },
  {
    id:"massages",
    icon:MessageSquare,
    label:"Massages",
    badge:"12",
  },
  {
    id:"calendar",
    icon:Calendar,
    label:"Calendar",
  },
  {
    id:"reports",
    icon:FileText,
    label:"Reports",
  },
  {
    id:"settings",
    icon:Settings,
    label:"Settings",
  },
] 

function Sidebar({collapsed,onToggle,currentPage,onPageChange,user}) {
  const [expandedItems, setExpandedItems]=useState(new Set());
  const [showUploadOption, setShowUploadOption] = useState(false);
  
  const toggleExpended=(itemid)=>{
    setExpandedItems((prev) => {
      // single-accordion: only one submenu open at a time
      if (prev.has(itemid)) return new Set()
      return new Set([itemid])
    })
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        return
      }
      
      // Create preview and update user
      const reader = new FileReader()
      reader.onloadend = () => {
        // Update user data in localStorage
        const userData = JSON.parse(localStorage.getItem('userData') || '{}')
        userData.avatar = reader.result
        localStorage.setItem('userData', JSON.stringify(userData))
        
        // Update registered users database
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
        const userIndex = registeredUsers.findIndex(u => u.id === userData.id)
        if (userIndex !== -1) {
          registeredUsers[userIndex].avatar = reader.result
          localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))
        }
        
        // Force page reload to update sidebar and header
        window.location.reload()
      }
      reader.readAsDataURL(file)
    }
  }


  return ( 
  <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col overflow-hidden transform transition-transform duration-300 ease-in-out shadow-lg md:relative md:shadow-none ${
    collapsed ? '-translate-x-full md:-translate-x-[15rem]' : 'translate-x-0'
  }`}>
    <div className={`w-64 h-full flex flex-col overflow-hidden ${
      collapsed ? 'w-0 md:w-16' : 'w-64'
    }`}>
      {/* Mobile menu button - top right of sidebar */}
      <div className='md:hidden absolute top-2 right-2 z-50'>
        <button 
          onClick={onToggle}
          className='p-1.5 bg-white dark:bg-slate-800 rounded-full shadow-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900'
          aria-label='Close sidebar'
        >
          <Menu className='w-4 h-4' />
        </button>
      </div>

      {/* Logo */}
      <div className='p-4 md:p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
        <div className='flex items-center space-x-2 md:space-x-3'>
          <div className='w-9 h-9 md:w-10 md:h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0'>
            <Zap className='w-5 h-5 md:w-6 md:h-6 text-white' />
          </div>
          {!collapsed && (
            <div className='flex-1 min-w-0'>
              <h1 className='text-lg md:text-xl font-bold text-slate-800 dark:text-white truncate'>nexus</h1>
              <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>admin panel</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Navigation - dynamic menu */}
      <nav className='flex-1 p-2 md:p-4 space-y-1 md:space-y-2 overflow-y-auto'>
      {menuItems.map((item) => {
        const isActive =
          currentPage === item.id ||
          currentPage.startsWith(`${item.id}-`)

        return (
          <div key={item.id}>
          <button 
            className={`w-full flex items-center justify-between p-2 md:p-3 rounded-lg md:rounded-xl transition-all duration-200
              ${isActive
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-blue-500/25 dark:shadow-purple-800/20'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-white'
              }`} 
            onClick={() => {
              if (item.submenu) {
                toggleExpended(item.id);
              } else {
                onPageChange(item.id);
                // On mobile, close sidebar when an item is clicked
                if (window.innerWidth < 768) {
                  onToggle();
                }
              }
            }}
            aria-expanded={item.submenu ? expandedItems.has(item.id) : undefined}
            aria-haspopup={!!item.submenu}
          >
            <div className='flex items-center space-x-2 md:space-x-3'>
              <item.icon className='w-4 h-4 md:w-5 md:h-5 flex-shrink-0' />
              
              {!collapsed && (
              <div className='flex items-center flex-1 min-w-0'>
                <span className='text-sm md:text-base font-medium text-left truncate'>
                  {item.label}
                </span>
                
                {item.badge && (
                  <span className='ml-2 px-1.5 py-0.5 text-[10px] md:text-xs font-medium text-white bg-red-500 rounded-full'>
                    {item.badge}
                  </span>
                )}
                
                {item.count !== undefined && (
                  <span className='ml-auto px-1.5 py-0.5 text-[10px] md:text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full'>
                    {item.count}
                  </span>
                )}
              </div>
            )}
            </div>
            
            {/* Arrow for submenu */}
            {!collapsed && item.submenu && (
              <ChevronDown 
                className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${expandedItems.has(item.id) ? 'transform rotate-180' : ''}`}
                aria-hidden="true"
              />
            )}
          </button>
          
          {/* Submenu items */}
          {!collapsed && item.submenu && expandedItems.has(item.id) && (
            <div className='ml-6 md:ml-8 mt-1 md:mt-2 space-y-0.5 md:space-y-1'>
              {item.submenu.map((subitem, index) => (
                <button 
                  key={index}
                  className={`w-full text-left p-1.5 md:p-2 text-xs md:text-sm rounded-lg transition-all duration-200
                    ${currentPage === `${item.id}-${subitem.id}`
                      ? 'bg-blue-50 dark:bg-slate-800/70 text-blue-700 dark:text-blue-200 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onPageChange(`${item.id}-${subitem.id}`);
                    // Close sidebar on mobile after selection
                    if (window.innerWidth < 768) {
                      onToggle();
                    }
                  }}
                > 
                  {subitem.label}
                </button>
              ))}
            </div>
          )}
        </div>
        )
      })}
    </nav>
    {/* User profile - only show when not collapsed */}
    {!collapsed && (
      <div className='p-3 md:p-4 border-t border-slate-200/50 dark:border-slate-700/50 mt-auto'>
        <div className='flex items-center space-x-2 md:space-x-3 p-2 md:p-3 rounded-lg md:rounded-xl bg-slate-50 dark:bg-slate-800/50'>
          <div className='relative'>
            {user?.avatar ? (
              <img 
                src={user.avatar}
                alt="User profile" 
                className='w-8 h-8 md:w-10 md:h-10 rounded-full ring-2 ring-blue-500 dark:ring-purple-500 object-cover flex-shrink-0'
              />
            ) : (
              <div className='w-8 h-8 md:w-10 md:h-10 rounded-full ring-2 ring-blue-500 dark:ring-purple-500 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0'>
                <span className='text-white font-semibold text-sm md:text-base'>
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
            )}
            {/* Add photo button */}
            <div className='absolute -bottom-1 -right-1'>
              <input
                type='file'
                id='sidebar-avatar-upload'
                accept='image/*'
                onChange={handlePhotoUpload}
                className='hidden'
              />
              <label
                htmlFor='sidebar-avatar-upload'
                className='w-5 h-5 md:w-6 md:h-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-md'
                title='Change profile picture'
              >
                <Plus className='w-3 h-3 md:w-3.5 md:h-3.5' />
              </label>
            </div>
          </div>
          <div className='min-w-0 flex-1'>
            <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>{user?.name || 'User'}</p>
            <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>{user?.role || 'User'}</p>
          </div>
          <button 
            className='p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors'
            onClick={onToggle}
            aria-label='Collapse sidebar'
          >
            <ChevronLeft className='w-4 h-4' />
          </button>
        </div>
      </div>
    )}
    
    {/* Collapse button - only show when not collapsed */}
    {!collapsed && (
      <div className='absolute -right-3 top-1/2 transform -translate-y-1/2'>
        <button 
          onClick={onToggle}
          className='p-1.5 bg-white dark:bg-slate-800 rounded-full shadow-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900'
          aria-label='Collapse sidebar'
        >
          <ChevronLeft className='w-4 h-4' />
        </button>
      </div>
    )}
    </div>
  </div>
  )
}

export default Sidebar
