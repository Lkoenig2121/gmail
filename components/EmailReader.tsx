import { format } from 'date-fns'
import { Star, Trash2, Reply, Forward, MoreVertical, Archive, Mail, Inbox } from 'lucide-react'
import { Email } from '@/types/email'

interface EmailReaderProps {
  email: Email | null
  onDelete: (emailId: string) => void
  onStar: (emailId: string) => void
}

export default function EmailReader({ email, onDelete, onStar }: EmailReaderProps) {
  if (!email) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-white text-gray-400">
        <Mail className="w-24 h-24 mb-4 opacity-20" />
        <p className="text-lg">Select an email to read</p>
        <p className="text-sm mt-2">Choose a message from the list to view its contents</p>
      </div>
    )
  }

  const getEmailName = (emailAddress: string) => {
    const name = emailAddress.split('@')[0]
    return name.split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ')
  }

  const getInitial = (emailAddress: string) => {
    return emailAddress.charAt(0).toUpperCase()
  }

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Action Bar */}
      <div className="border-b border-gray-200 px-6 py-3 flex items-center gap-2 bg-gray-50">
        <button
          onClick={() => onDelete(email.id)}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Delete"
        >
          <Trash2 className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Archive">
          <Archive className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Mark as unread">
          <Inbox className="w-5 h-5 text-gray-600" />
        </button>
        <button
          onClick={() => onStar(email.id)}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title={email.starred ? "Unstar" : "Star"}
        >
          <Star className={`w-5 h-5 ${email.starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`} />
        </button>
        
        <div className="flex-1"></div>

        <button className="p-2 hover:bg-gray-200 rounded transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Email Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Subject */}
          <h1 className="text-3xl font-normal text-gray-900 mb-6">{email.subject}</h1>

          {/* Labels */}
          {email.labels && email.labels.length > 0 && (
            <div className="flex gap-2 mb-6">
              {email.labels.map((label) => (
                <span
                  key={label}
                  className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium"
                >
                  {label}
                </span>
              ))}
            </div>
          )}

          {/* Sender Info */}
          <div className="flex items-start gap-4 mb-8 pb-6 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-lg flex-shrink-0">
              {getInitial(email.from)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <h2 className="text-base font-medium text-gray-900">
                    {getEmailName(email.from)}
                  </h2>
                  <p className="text-sm text-gray-500">{email.from}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {format(new Date(email.timestamp), 'MMM d, yyyy, h:mm a')}
                </span>
              </div>
              
              <div className="text-sm text-gray-600 mt-2">
                <span className="text-gray-500">to </span>
                <span>{email.to}</span>
              </div>
            </div>
          </div>

          {/* Email Body */}
          <div className="prose prose-sm max-w-none">
            <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {email.body}
            </div>
          </div>

          {/* Attachments */}
          {email.attachments && email.attachments.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                {email.attachments.length} Attachment{email.attachments.length > 1 ? 's' : ''}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {email.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xs font-medium">
                        {attachment.filename.split('.').pop()?.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {attachment.filename}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(attachment.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reply Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium">
              <Reply className="w-4 h-4" />
              Reply
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 font-medium">
              <Forward className="w-4 h-4" />
              Forward
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

