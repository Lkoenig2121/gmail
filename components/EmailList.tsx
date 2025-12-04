import { formatDistanceToNow } from 'date-fns'
import { Star, Trash2, Inbox, Users, Tag, AlertOctagon } from 'lucide-react'
import { Email } from '@/types/email'
import { TabType } from '@/app/page'

interface EmailListProps {
  emails: Email[]
  allEmails: Email[]
  selectedEmail: Email | null
  onEmailSelect: (email: Email) => void
  onDeleteEmail: (emailId: string) => void
  onStarEmail: (emailId: string) => void
  loading: boolean
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export default function EmailList({
  emails,
  allEmails,
  selectedEmail,
  onEmailSelect,
  onDeleteEmail,
  onStarEmail,
  loading,
  activeTab,
  onTabChange
}: EmailListProps) {
  const getInitial = (email: string) => {
    return email.charAt(0).toUpperCase()
  }

  const getEmailName = (email: string) => {
    const name = email.split('@')[0]
    return name.split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')
  }

  const getTabCount = (tab: TabType) => {
    switch (tab) {
      case 'inbox':
        return allEmails.filter(e => !e.read && !e.labels?.includes('Spam')).length
      case 'starred':
        return allEmails.filter(e => e.starred).length
      case 'social':
        return allEmails.filter(e => 
          e.labels?.some(label => 
            ['Social', 'Newsletter', 'Meetup', 'Events'].includes(label)
          ) || 
          e.from.includes('newsletter') || 
          e.from.includes('meetup') ||
          e.from.includes('slack')
        ).length
      case 'labels':
        return allEmails.filter(e => e.labels && e.labels.length > 0 && !e.labels.includes('Spam')).length
      case 'spam':
        return allEmails.filter(e => e.labels?.includes('Spam') || e.labels?.includes('Phishing')).length
      default:
        return 0
    }
  }

  const getTabName = (tab: TabType) => {
    switch (tab) {
      case 'inbox':
        return 'Inbox'
      case 'starred':
        return 'Starred'
      case 'social':
        return 'Social'
      case 'labels':
        return 'Labels'
      case 'spam':
        return 'Spam'
      default:
        return ''
    }
  }

  return (
    <div className="w-full md:w-96 lg:w-[400px] border-r border-gray-200 bg-white flex flex-col">
      {/* Sidebar Navigation */}
      <div className="p-3 border-b border-gray-200">
        <button className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">
          + Compose
        </button>
      </div>

      <nav className="px-2 py-2 border-b border-gray-200">
        <div className="space-y-1">
          <button
            onClick={() => onTabChange('inbox')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
              activeTab === 'inbox'
                ? 'bg-blue-50 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Inbox className="w-5 h-5" />
            <span>Inbox</span>
            {getTabCount('inbox') > 0 && (
              <span className="ml-auto text-xs">{getTabCount('inbox')}</span>
            )}
          </button>
          <button
            onClick={() => onTabChange('starred')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
              activeTab === 'starred'
                ? 'bg-blue-50 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Star className="w-5 h-5" />
            <span>Starred</span>
            {getTabCount('starred') > 0 && (
              <span className="ml-auto text-xs">{getTabCount('starred')}</span>
            )}
          </button>
          <button
            onClick={() => onTabChange('social')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
              activeTab === 'social'
                ? 'bg-blue-50 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Social</span>
            {getTabCount('social') > 0 && (
              <span className="ml-auto text-xs">{getTabCount('social')}</span>
            )}
          </button>
          <button
            onClick={() => onTabChange('labels')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
              activeTab === 'labels'
                ? 'bg-blue-50 text-blue-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Tag className="w-5 h-5" />
            <span>Labels</span>
            {getTabCount('labels') > 0 && (
              <span className="ml-auto text-xs">{getTabCount('labels')}</span>
            )}
          </button>
          <button
            onClick={() => onTabChange('spam')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg font-medium transition-colors ${
              activeTab === 'spam'
                ? 'bg-red-50 text-red-600'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <AlertOctagon className="w-5 h-5" />
            <span>Spam</span>
            {getTabCount('spam') > 0 && (
              <span className="ml-auto text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded">
                {getTabCount('spam')}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto">
        {/* Active Tab Header */}
        <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
          <h2 className="text-sm font-medium text-gray-900">{getTabName(activeTab)}</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {emails.length} {emails.length === 1 ? 'email' : 'emails'}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : emails.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400">
            <Inbox className="w-12 h-12 mb-2" />
            <p className="text-sm">No emails in {getTabName(activeTab).toLowerCase()}</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {emails.map((email) => (
              <div
                key={email.id}
                onClick={() => onEmailSelect(email)}
                className={`
                  px-4 py-3 cursor-pointer transition-colors hover:shadow-sm
                  ${selectedEmail?.id === email.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'}
                  ${!email.read ? 'bg-white' : 'bg-gray-50'}
                `}
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white font-medium
                    ${!email.read ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 'bg-gray-400'}
                  `}>
                    {getInitial(email.from)}
                  </div>

                  {/* Email Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm truncate ${!email.read ? 'font-semibold text-gray-900' : 'font-normal text-gray-700'}`}>
                        {getEmailName(email.from)}
                      </span>
                      <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                        {formatDistanceToNow(new Date(email.timestamp), { addSuffix: true })}
                      </span>
                    </div>
                    
                    <h3 className={`text-sm truncate mb-1 ${!email.read ? 'font-semibold text-gray-900' : 'font-normal text-gray-700'}`}>
                      {email.subject}
                    </h3>
                    
                    <p className="text-xs text-gray-500 truncate">
                      {email.body.split('\n')[0]}
                    </p>

                    {/* Labels */}
                    {email.labels && email.labels.length > 0 && (
                      <div className="flex gap-1 mt-2">
                        {email.labels.map((label) => (
                          <span key={label} className="text-xs px-2 py-0.5 bg-gray-200 text-gray-700 rounded">
                            {label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onStarEmail(email.id)
                      }}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <Star className={`w-4 h-4 ${email.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteEmail(email.id)
                      }}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

