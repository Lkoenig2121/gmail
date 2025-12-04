'use client'

import { useState, useEffect } from 'react'
import EmailList from '@/components/EmailList'
import EmailReader from '@/components/EmailReader'
import Header from '@/components/Header'
import { Email } from '@/types/email'

export type TabType = 'inbox' | 'starred' | 'social' | 'labels' | 'spam'

export default function Home() {
  const [emails, setEmails] = useState<Email[]>([])
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<TabType>('inbox')

  useEffect(() => {
    fetchEmails()
  }, [])

  const fetchEmails = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/emails')
      const data = await response.json()
      setEmails(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching emails:', error)
      setLoading(false)
    }
  }

  const handleEmailSelect = (email: Email) => {
    setSelectedEmail(email)
    if (!email.read) {
      markAsRead(email.id)
    }
  }

  const markAsRead = async (emailId: string) => {
    try {
      await fetch(`http://localhost:3001/api/emails/${emailId}/read`, {
        method: 'PUT'
      })
      setEmails(emails.map(email => 
        email.id === emailId ? { ...email, read: true } : email
      ))
    } catch (error) {
      console.error('Error marking email as read:', error)
    }
  }

  const handleDeleteEmail = async (emailId: string) => {
    try {
      await fetch(`http://localhost:3001/api/emails/${emailId}`, {
        method: 'DELETE'
      })
      setEmails(emails.filter(email => email.id !== emailId))
      if (selectedEmail?.id === emailId) {
        setSelectedEmail(null)
      }
    } catch (error) {
      console.error('Error deleting email:', error)
    }
  }

  const handleStarEmail = async (emailId: string) => {
    try {
      const email = emails.find(e => e.id === emailId)
      await fetch(`http://localhost:3001/api/emails/${emailId}/star`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ starred: !email?.starred })
      })
      setEmails(emails.map(email => 
        email.id === emailId ? { ...email, starred: !email.starred } : email
      ))
      if (selectedEmail?.id === emailId) {
        setSelectedEmail({ ...selectedEmail, starred: !selectedEmail.starred })
      }
    } catch (error) {
      console.error('Error starring email:', error)
    }
  }

  const getFilteredEmails = () => {
    switch (activeTab) {
      case 'inbox':
        return emails.filter(email => !email.labels?.includes('Spam'))
      case 'starred':
        return emails.filter(email => email.starred)
      case 'social':
        return emails.filter(email => 
          email.labels?.some(label => 
            ['Social', 'Newsletter', 'Meetup', 'Events'].includes(label)
          ) || 
          email.from.includes('newsletter') || 
          email.from.includes('meetup') ||
          email.from.includes('slack')
        )
      case 'labels':
        return emails.filter(email => email.labels && email.labels.length > 0 && !email.labels.includes('Spam'))
      case 'spam':
        return emails.filter(email => email.labels?.includes('Spam') || email.labels?.includes('Phishing'))
      default:
        return emails
    }
  }

  const filteredEmails = getFilteredEmails()

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <EmailList
          emails={filteredEmails}
          allEmails={emails}
          selectedEmail={selectedEmail}
          onEmailSelect={handleEmailSelect}
          onDeleteEmail={handleDeleteEmail}
          onStarEmail={handleStarEmail}
          loading={loading}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <EmailReader
          email={selectedEmail}
          onDelete={handleDeleteEmail}
          onStar={handleStarEmail}
        />
      </div>
    </div>
  )
}

