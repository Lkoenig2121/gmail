# Gmail Clone - Email List & Reader Panel

A modern email application built with Next.js, TypeScript, Tailwind CSS, and Express. Features a clean, Gmail-inspired interface with an email list panel and a detailed reader view.

## Features

- 📧 **Email List View**: Browse all your emails with sender, subject, and preview
- 📖 **Email Reader Panel**: Read full email content with rich formatting
- ⭐ **Star Emails**: Mark important emails for quick access
- 🗑️ **Delete Emails**: Remove unwanted messages
- 🗂️ **Switchable Tabs**: Filter emails by Inbox, Starred, Social, Labels, or Spam
- 🚨 **Spam Folder**: Enjoy 10+ hilarious mock spam emails (Nigerian princes, crypto scams, and more!)
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile
- 🎨 **Modern UI**: Clean, Gmail-inspired interface with Tailwind CSS
- 🔄 **Real-time Updates**: Instant UI updates when marking as read, starring, or deleting
- 🎭 **18 Mock Emails**: Diverse collection including work emails, newsletters, and entertaining spam

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Express.js, Node.js
- **Icons**: Lucide React
- **Date Formatting**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

### Running the Application

You need to run both the frontend and backend servers:

1. **Start the Express backend server** (in one terminal):

```bash
npm run server
```

The API server will start on `http://localhost:3001`

2. **Start the Next.js development server** (in another terminal):

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build the Next.js application for production
- `npm run start` - Start Next.js production server
- `npm run server` - Start the Express backend API server
- `npm run lint` - Run ESLint

## Project Structure

```
gmail/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── Header.tsx         # Header with search
│   ├── EmailList.tsx      # Email list sidebar
│   └── EmailReader.tsx    # Email content viewer
├── server/                # Express backend
│   └── index.ts           # API server with mock data
├── types/                 # TypeScript type definitions
│   └── email.ts           # Email interface
└── README.md              # This file
```

## API Endpoints

- `GET /api/emails` - Get all emails
- `GET /api/emails/:id` - Get single email
- `PUT /api/emails/:id/read` - Mark email as read
- `PUT /api/emails/:id/star` - Star/unstar email
- `DELETE /api/emails/:id` - Delete email

## Features in Detail

### Tabs & Filtering
- **Inbox**: Shows all legitimate emails (spam filtered out)
- **Starred**: Displays only your starred/favorited emails
- **Social**: Filters social media, newsletters, and event emails
- **Labels**: Shows all labeled emails (except spam)
- **Spam**: The fun folder! 10 hilarious spam emails including:
  - Nigerian prince inheritance scams
  - Fake Amazon/PayPal phishing attempts
  - "You've won the lottery!" messages
  - Crypto get-rich-quick schemes
  - Tech support scams
  - Dating site spam
  - Fake IRS refund offers
  - And more entertaining spam!

### Email List
- Shows sender name with avatar
- Displays subject and preview text
- Shows relative timestamps (e.g., "2 hours ago")
- Visual indicators for unread emails (bold text, colored avatar)
- Star and delete actions on each email
- Label badges for categorization
- Active tab highlighting with email counts

### Email Reader
- Full email content display
- Sender information with avatar
- Formatted timestamp
- Action buttons (Reply, Forward, Delete, Archive, Star)
- Support for email labels
- Attachment display (UI ready)

### Responsive Design
- Desktop: Side-by-side panels
- Mobile: Stacked layout
- Smooth transitions and hover effects

## Mock Email Collection

The app includes 18 diverse mock emails:

**Legitimate Emails (8):**
- Work project updates
- Design review requests
- GitHub notifications
- Tech newsletters
- Team digests
- Meetup invitations
- Billing statements
- HR reminders

**Spam Emails (10):**
- Nigerian prince inheritance
- Fake Amazon suspension
- Lottery winner notifications
- Dating site spam
- Crypto investment scams
- PayPal phishing
- Pharmacy offers
- Fake Microsoft tech support
- Work-from-home schemes
- IRS tax refund scams

## Customization

### Adding More Emails

Edit `server/index.ts` and add more email objects to the `emails` array. Mark spam emails with the `'Spam'` label.

### Styling

Modify `tailwind.config.ts` to customize colors, spacing, and other design tokens.

### Components

All components are in the `components/` directory and can be easily customized or extended.

## Future Enhancements

- [ ] Compose new email functionality
- [ ] Email search
- [ ] Filter by labels/categories
- [ ] Multiple email selection
- [ ] Pagination
- [ ] Real authentication
- [ ] Database integration
- [ ] File attachments upload/download
- [ ] Rich text email composition
- [ ] Email threads/conversations

## License

MIT

## Author

Created as a demonstration of modern web development with Next.js and Express.

