import { Bell, CheckCheck, X } from 'lucide-react'
import React from 'react'

function NotificationsModal({onClose}) {
  return (
    <div className='fixed inset-0 z-50 flex justify-end bg-black/30' onClose={onClose}>
        <div className='bg-white w-full max-w-sm h-full shadow-xl p-5' onClick={(e) => e.stopPropagation()}>
            <div className='flex justify-between items-center border-b pb-4'>
                <div className="flex items-center gap-2">
                    <Bell size={20}/>
                    <h1 className='text-lg font-semibold'>Notifications</h1>
                </div>
                <button type="button" onClick={onClose} className='cursor-pointer' aria-label="Close Notifications"> 
                    <X size={20}/>
                </button>
            </div>
            <div className='flex justify-between items-center py-4 text-sm'>
                <span className='text-sm text-gray-500'>
                    Recent Notifications
                </span>
                <button type="button" className='flex gap-2 items-center text-blue-500 text-sm cursor-pointer'>
                    <CheckCheck size={16}/>
                     Mark all read
                </button>
            </div>
            <div className="space-y-3">
                <div className='p-3 rounded-lg bg-blue-50'>
                    <h3 className='font-medium text-sm'>
                        Video Processing Completed
                    </h3>
                    <p className='text-xs text-gray-500 mt-1'>
                        Your video is ready to stream.
                    </p>
                    <span className='text-xs text-gray-400'> 
                        5 Minute ago
                    </span>
                </div>
            </div>
            <div className='p-3 rounded-lg hover:bg-gray-50'>
                <h3 className='font-medium text-sm'>
                     New subscriber
                </h3>
                <p className='text-xs text-gray-500 mt-1'>
                    You have a new subscriber.
                </p>
                <span className='text-xs text-gray-400'>
                    1 hour ago
                </span>
            </div>
        </div>
    </div>
  )
}

export default NotificationsModal
