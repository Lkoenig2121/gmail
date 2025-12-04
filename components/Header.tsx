'use client'

import { Search, Menu } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import ProfilePopup from './ProfilePopup'

export default function Header() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [popupPosition, setPopupPosition] = useState({ top: 0, right: 0 })
  const avatarRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isProfileOpen && avatarRef.current) {
      const rect = avatarRef.current.getBoundingClientRect()
      setPopupPosition({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right
      })
    }
  }, [isProfileOpen])

  const handleAvatarClick = () => {
    setIsProfileOpen(!isProfileOpen)
  }

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Menu className="w-6 h-6 text-gray-600" />
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <h1 className="text-xl font-normal text-gray-700">Gmail</h1>
        </div>

        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search mail"
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            ref={avatarRef}
            onClick={handleAvatarClick}
            className={`w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center hover:ring-2 hover:ring-blue-300 transition-all ${
              isProfileOpen ? 'ring-2 ring-blue-400' : ''
            }`}
            title="Account"
          >
            <span className="text-white font-medium text-sm">U</span>
          </button>
        </div>
      </header>

      <ProfilePopup 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)}
        position={popupPosition}
      />
    </>
  )
}

