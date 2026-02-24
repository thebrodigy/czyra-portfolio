import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Czyra Fenix | Virtual Administrative Assistant',
  description:
    'Professional virtual administrative assistant helping entrepreneurs and executives reclaim their time. Expert in inbox management, scheduling, project coordination, and more.',
  keywords: 'virtual assistant, administrative assistant, executive support, remote assistant, Czyra Fenix',
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✨</text></svg>" },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
