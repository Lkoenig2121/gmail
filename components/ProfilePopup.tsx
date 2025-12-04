import { User, Settings, HelpCircle, LogOut, Shield, Palette } from 'lucide-react'

interface ProfilePopupProps {
  isOpen: boolean
  onClose: () => void
  position: { top: number; right: number }
}

export default function ProfilePopup({ isOpen, onClose, position }: ProfilePopupProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Popup */}
      <div 
        className="fixed z-50 bg-white rounded-lg shadow-2xl border border-gray-200 w-80"
        style={{ 
          top: `${position.top}px`, 
          right: `${position.right}px`,
        }}
      >
        {/* User Info Section */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              U
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">User Account</h3>
              <p className="text-sm text-gray-500 truncate">me@gmail.com</p>
            </div>
          </div>
          <button className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Manage your Account
          </button>
        </div>

        {/* Account Options */}
        <div className="py-2">
          <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
            <User className="w-5 h-5 text-gray-600" />
            <div>
              <div className="text-sm font-medium text-gray-900">View Profile</div>
              <div className="text-xs text-gray-500">See your account details</div>
            </div>
          </button>
          
          <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
            <Settings className="w-5 h-5 text-gray-600" />
            <div>
              <div className="text-sm font-medium text-gray-900">Settings</div>
              <div className="text-xs text-gray-500">Customize your experience</div>
            </div>
          </button>
          
          <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
            <Palette className="w-5 h-5 text-gray-600" />
            <div>
              <div className="text-sm font-medium text-gray-900">Theme</div>
              <div className="text-xs text-gray-500">Change appearance</div>
            </div>
          </button>
          
          <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
            <Shield className="w-5 h-5 text-gray-600" />
            <div>
              <div className="text-sm font-medium text-gray-900">Privacy & Security</div>
              <div className="text-xs text-gray-500">Manage your data</div>
            </div>
          </button>
        </div>

        {/* Help & Feedback */}
        <div className="py-2 border-t border-gray-200">
          <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
            <HelpCircle className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-900">Help & Feedback</span>
          </button>
        </div>

        {/* Sign Out */}
        <div className="p-3 border-t border-gray-200">
          <button className="w-full py-2 px-4 bg-red-50 border border-red-200 rounded-lg text-sm font-medium text-red-700 hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
          <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-700 hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-gray-700 hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </>
  )
}

