import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Local SEO Keyword Spy — Track Competitors\' Local Rankings',
  description: 'Monitor competitor rankings for local keywords and receive weekly reports with ranking changes. Perfect for local business owners and marketing agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2c58c372-7112-4bc3-b871-0c66538e863a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
