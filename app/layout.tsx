import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FormFill Pro — Smart Form Autofill for DevOps & Developers',
  description: 'Browser extension that learns from your form submissions and automatically fills similar forms across websites with validation and conflict resolution.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b76fb21f-2b2b-498f-a94c-16f04242e95d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
