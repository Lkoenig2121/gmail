export interface Email {
  id: string
  from: string
  to: string
  subject: string
  body: string
  timestamp: string
  read: boolean
  starred: boolean
  labels?: string[]
  attachments?: Attachment[]
}

export interface Attachment {
  id: string
  filename: string
  size: number
  type: string
}

