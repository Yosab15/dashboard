import { Bell, Clock, CreditCard, Settings, ShoppingCart, Users } from 'lucide-react'
import React from 'react'

const activities=[
    {
        id:1,
        type:"user",
        icon:Users,
        title:"New user registered",
        description:"john_doe created an account.",
        time:"2 hours ago",
        color:"text-blue-600",
        bgcolor:"bg-blue-100 dark:bg-blue-900/30",
    },
    {
        id:2,
        type:"order",
        icon: ShoppingCart,
        title:"New order received",
        description:"Order #3847 for $2,399.",
        time:"5 minutes ago",
        color:"text-emerald-500",
        bgcolor:"bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
        id:3,
        type:"payment",
        icon: CreditCard,
        title:"Payment processed",
        description:"Payment of $1,199 completed.",
        time:"1 day ago",
        color:"text-purple-500",
        bgcolor:"bg-purple-100 dark:bg-purple-900/30",
    },
    {
        id:4,
        type:"system",
        icon: Settings,
        title:"System update",
        description:"database backup completed.",
        time:"1 hour ago",
        color:"text-orange-500",
        bgcolor:"bg-orange-100 dark:bg-orange-900/30",
    },
    {
        id:5,
        type:"notification",
        icon: Bell,
        title:"Low stock alert",
        description:"iphone 15 pro stock is low.",
        time:"30 minutes ago",
        color:"text-red-500",
        bgcolor:"bg-red-100 dark:bg-red-900/30",
    },
]

function ActivityFeed() {
  return (
    <div className='bg-white/80 dark:bg-slate-900/80 p-4 backdrop-blur-xl 
    rounded-2xl border border-slate-200/50 dark:border-slate-700/50'>
        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50' >
            <div>
                <h3 className=' text-lg font-bold text-slate-800 dark:text-white' >
                    Activity feed
                </h3>
                <p className='text-sm text-slate-500 dark:text-slate-400'>Latest activity on your account</p>
            </div>
            <button className='text-blue-600 hover:text-blue-700 text-sm font-medium mt-2' >
                View All
            </button>
        </div>
        {/* activities list dynamic */ }
        <div className='p-6'>
            <div className='space-y-4' >
                {activities.map((activity,index)=>{
                    return(<div className='flex items-start space-x-4 p-4 rounded-xl
                bg-slate-100 dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors' key={index}>
                <div className={`p-2 rounded-lg ${activity.bgcolor} `}>
                    <activity.icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className='flex-1 min-w-0'>
                    <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>{activity.title}</h4>
                    <p className='text-sm text-slate-600 dark:text-slate-400 truncate'>{activity.description}</p>
                    <div className='flex items-center-safe space-x-1 mt-1'>
                        <Clock className='w-4 h-4 text-slate-400'/>
                        <span className='text-xs text-slate-500 dark:text-slate-400' >
                            {activity.time}
                        </span>

                    </div>
                </div>
                </div>
                )
                })}

            </div>
        </div>
    </div>
  )
}

export default ActivityFeed