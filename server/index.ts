import express from 'express'
import cors from 'cors'
import { Email } from '../types/email'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Mock email data
let emails: Email[] = [
  {
    id: '1',
    from: 'john.doe@company.com',
    to: 'me@gmail.com',
    subject: 'Q4 Project Updates and Next Steps',
    body: `Hi Team,

I wanted to share some important updates regarding our Q4 projects. We've made significant progress on the main deliverables, and I'm pleased to announce that we're ahead of schedule.

Key highlights:
- Product launch is scheduled for next month
- All critical bugs have been resolved
- User testing feedback has been overwhelmingly positive

Please review the attached documents and let me know if you have any questions or concerns.

Best regards,
John`,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Work', 'Important']
  },
  {
    id: '2',
    from: 'sarah.johnson@design.io',
    to: 'me@gmail.com',
    subject: 'New Design Mockups - Please Review',
    body: `Hello,

I've completed the new design mockups for the dashboard redesign project. I've incorporated all the feedback from our last meeting and made several improvements to the user interface.

The mockups include:
- Updated navigation menu
- Improved data visualization
- Mobile-responsive layouts
- Dark mode variants

Please take a look and let me know what you think. I'm available for a call if you'd like to discuss any changes.

Thanks!
Sarah`,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: true,
    labels: ['Design', 'Review']
  },
  {
    id: '3',
    from: 'notifications@github.com',
    to: 'me@gmail.com',
    subject: '[GitHub] You have 3 new pull requests to review',
    body: `Hi there,

You have been requested to review 3 pull requests:

1. Fix: Update authentication flow - @developer1
2. Feature: Add dark mode support - @developer2
3. Refactor: Optimize database queries - @developer3

Click here to view and review these pull requests.

Best,
GitHub Team`,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['GitHub', 'Development']
  },
  {
    id: '4',
    from: 'marketing@newsletter.com',
    to: 'me@gmail.com',
    subject: 'Weekly Newsletter: Tech Trends & Innovations',
    body: `Welcome to this week's newsletter!

This week's top stories:
📱 New smartphone breakthrough in battery technology
🤖 AI advances in natural language processing
🚀 SpaceX announces new Mars mission timeline
💻 Latest web development frameworks comparison

Click below to read the full articles and stay updated with the latest tech news.

Unsubscribe | Manage Preferences`,
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Newsletter', 'Tech']
  },
  {
    id: '5',
    from: 'team@slack.com',
    to: 'me@gmail.com',
    subject: 'Your weekly Slack digest',
    body: `Hi there!

Here's what happened in your Slack workspace this week:

📊 Channel activity:
- #general: 156 messages
- #engineering: 234 messages
- #design: 89 messages

🔔 You were mentioned 12 times
📎 15 files were shared with you

Stay connected with your team!

The Slack Team`,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Slack', 'Digest']
  },
  {
    id: '6',
    from: 'events@meetup.com',
    to: 'me@gmail.com',
    subject: 'Upcoming Tech Meetup: Modern Web Development',
    body: `You're invited!

Join us for an exciting evening of learning and networking at our Modern Web Development meetup.

📅 Date: Next Friday, 6:00 PM
📍 Location: Tech Hub Downtown
👥 Expected attendees: 50+

Topics:
- React Server Components
- Next.js 14 features
- TypeScript best practices
- Q&A session

RSVP now to secure your spot!`,
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: true,
    labels: ['Events', 'Meetup']
  },
  {
    id: '7',
    from: 'support@aws.amazon.com',
    to: 'me@gmail.com',
    subject: 'AWS Billing Statement - December 2024',
    body: `Dear Customer,

Your AWS billing statement for December 2024 is now available.

Summary:
- Total charges: $142.50
- EC2 instances: $85.00
- S3 storage: $32.50
- Lambda functions: $15.00
- Other services: $10.00

View detailed breakdown in your AWS console.

Thank you for using AWS!`,
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Billing', 'AWS']
  },
  {
    id: '8',
    from: 'hr@company.com',
    to: 'me@gmail.com',
    subject: 'Reminder: Annual Performance Review',
    body: `Hello,

This is a friendly reminder that your annual performance review is scheduled for next week.

Details:
- Date: Tuesday, December 10th
- Time: 2:00 PM
- Duration: 1 hour
- Location: Conference Room B

Please prepare:
- Self-assessment form (attached)
- List of accomplishments
- Goals for next year

Looking forward to our discussion!

Best,
HR Team`,
    timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['HR', 'Important']
  },
  // SPAM EMAILS 🎭
  {
    id: '9',
    from: 'prince.nigeria@hotmail.com',
    to: 'me@gmail.com',
    subject: 'URGENT: You Have Inherited $25 Million USD!!!',
    body: `Dear Beloved Friend,

I am Prince Okonkwo from Nigeria. I have good news for you! You have been selected to receive $25,000,000 (Twenty-Five Million US Dollars) from my late father's estate.

All I need is:
- Your full name
- Bank account details
- Social security number
- A small processing fee of $5,000

This is 100% LEGITIMATE and LEGAL. Please respond IMMEDIATELY as this offer expires in 24 hours!

God Bless You,
Prince Okonkwo III
Royal Family of Nigeria`,
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '10',
    from: 'no-reply@amaz0n-security.xyz',
    to: 'me@gmail.com',
    subject: '⚠️ Your Amazon Account Has Been Suspended',
    body: `ATTENTION CUSTOMER!

Your Amazon account has been SUSPENDED due to suspicious activity detected.

IMMEDIATE ACTION REQUIRED:
Click here to verify your account: http://totally-legit-amazon.xyz/login

If you do not verify within 24 hours, your account will be PERMANENTLY DELETED and all pending orders will be cancelled.

Customer ID: 8347239847
Case Number: AMZ-FAKE-123

Amazon "Security" Team
(Definitely not a scam)`,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam', 'Phishing']
  },
  {
    id: '11',
    from: 'lottery-winner@mega-millions.biz',
    to: 'me@gmail.com',
    subject: '🎉 CONGRATULATIONS! You Won $10,000,000 in the Lottery!',
    body: `🎊🎊🎊 CONGRATULATIONS 🎊🎊🎊

YOU ARE A WINNER!!!

Your email address was randomly selected in our international lottery draw. You have won:

💰 $10,000,000 USD 💰

To claim your prize, please send:
1. Copy of your passport
2. Bank account information
3. Processing fee of $2,500

Act NOW! This offer is only valid for the next 48 hours!

Dr. Lucky McScammer
International Lottery Commission
Totally Real Organization`,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '12',
    from: 'hot-singles@dating4you.ru',
    to: 'me@gmail.com',
    subject: '💕 25 Hot Singles in Your Area Want to Meet YOU!',
    body: `Hey there 😘

There are 25 GORGEOUS singles in your area who want to meet you RIGHT NOW!

💋 Click here to see their profiles
💋 100% FREE (but not really)
💋 No credit card needed (we'll ask later)

Don't be lonely anymore! Your soulmate is waiting!

*By clicking you agree to sell your soul and receive 500 spam emails per day

Unsubscribe (this button doesn't work)`,
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '13',
    from: 'crypto-millionaire@blockchain-genius.io',
    to: 'me@gmail.com',
    subject: '🚀 Turn $100 into $1 MILLION with This One Weird Crypto Trick!',
    body: `Yo bro! 🔥🔥🔥

I made $50 MILLION in 3 weeks using this SECRET CRYPTO METHOD that Wall Street doesn't want you to know about!!!

💎 Buy my course for only $997 $97 (LIMITED TIME!)
💎 Join my Discord (another $50/month)
💎 Follow my signals (100% accurate*)

*Results not typical. Past performance doesn't indicate future results. Most people lose all their money. Please don't sue us.

🚀 TO THE MOON! 🚀

Chad "Crypto King" McBrotein
Self-proclaimed Financial Advisor
(Not licensed in any jurisdiction)`,
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '14',
    from: 'billing@paypa1-secure.net',
    to: 'me@gmail.com',
    subject: 'Your PayPal Account Will Be Limited',
    body: `Dear PayPal User,

We have detected unusual activity on your account. Your account will be limited unless you verify your information immediately.

Recent transaction:
Amount: $1,847.99
Recipient: Suspicious Person Inc.

To restore full access, please:
1. Click this definitely-real link
2. Enter your login credentials
3. Provide your SSN and mother's maiden name

Failure to comply will result in permanent account closure.

PayPaI Security Team
(Notice the "I" instead of "l" in our domain? That's how you know it's legit!)`,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam', 'Phishing']
  },
  {
    id: '15',
    from: 'viagra-discount@pills-4-cheap.ru',
    to: 'me@gmail.com',
    subject: '💊 80% OFF Pharmacy - No Prescription Needed!!!',
    body: `AMAZING PHARMACY DEALS!!!

💊 Viagra - 80% OFF
💊 Other medications we can't mention
💊 Questionable substances
💊 Probably not FDA approved

FREE SHIPPING FROM UNKNOWN COUNTRY!
No prescription required!
Your doctor doesn't need to know!

ORDER NOW and get a FREE sketchy supplement!

Dr. Not-A-Real-Doctor
Totally Legitimate Online Pharmacy™`,
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '16',
    from: 'tech-support@micros0ft.xyz',
    to: 'me@gmail.com',
    subject: 'URGENT: Your Computer Has a Virus!!!',
    body: `ALERT ALERT ALERT!!!

This is Microsoft Tech Support. We have detected 457 VIRUSES on your computer!

Your personal information is at risk! Your bank accounts may be compromised!

CALL US IMMEDIATELY: 1-800-SCAM-YOU

Our "certified" technicians will:
- Remote access your computer
- Install more malware (we mean antivirus)
- Charge you $399 for the privilege
- Steal your data

DO NOT SHUT DOWN YOUR COMPUTER!
(Actually, please do shut it down)

Microsoft Tech Support Team
(Not affiliated with actual Microsoft)`,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '17',
    from: 'job-offer@work-from-home.biz',
    to: 'me@gmail.com',
    subject: '💰 Make $5000/Week Working From Home! No Experience!',
    body: `WORK FROM HOME OPPORTUNITY!!!

Earn $5000-$10000 per week from the comfort of your home!

Requirements:
✅ Own a computer
✅ Have a bank account (that we can drain)
✅ No experience needed!
✅ No questions asked!

Job duties:
- Receive money transfers (money laundering)
- Forward packages (stolen goods)
- Cash checks (fraud)

This is totally legal and not suspicious at all!

Small registration fee: $499

Apply now before this amazing opportunity disappears (when the FBI shows up)!`,
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    starred: false,
    labels: ['Spam']
  },
  {
    id: '18',
    from: 'irs@tax-refund-center.ru',
    to: 'me@gmail.com',
    subject: 'IRS: You Have a Tax Refund of $4,276.89',
    body: `Dear Taxpayer,

The Internal Revenue Service has determined that you are eligible for a tax refund of $4,276.89.

To claim your refund, please click the link below and provide:
- Social Security Number
- Bank account details
- Credit card information (for verification purposes)

Note: The IRS definitely contacts people via email and asks for personal information this way. This is totally standard procedure.

Please respond within 72 hours or your refund will be forfeited.

IRS Refund Department
(Totally real government agency)
Website: definitely-not-the-irs.ru`,
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    read: false,
    starred: false,
    labels: ['Spam', 'Phishing']
  }
]

// Get all emails
app.get('/api/emails', (req, res) => {
  res.json(emails)
})

// Get single email
app.get('/api/emails/:id', (req, res) => {
  const email = emails.find(e => e.id === req.params.id)
  if (email) {
    res.json(email)
  } else {
    res.status(404).json({ error: 'Email not found' })
  }
})

// Mark email as read
app.put('/api/emails/:id/read', (req, res) => {
  const email = emails.find(e => e.id === req.params.id)
  if (email) {
    email.read = true
    res.json(email)
  } else {
    res.status(404).json({ error: 'Email not found' })
  }
})

// Star/unstar email
app.put('/api/emails/:id/star', (req, res) => {
  const email = emails.find(e => e.id === req.params.id)
  if (email) {
    email.starred = req.body.starred
    res.json(email)
  } else {
    res.status(404).json({ error: 'Email not found' })
  }
})

// Delete email
app.delete('/api/emails/:id', (req, res) => {
  const index = emails.findIndex(e => e.id === req.params.id)
  if (index !== -1) {
    emails.splice(index, 1)
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Email not found' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

