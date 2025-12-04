import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gmail Clone',
  description: 'Email list and reader panel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

