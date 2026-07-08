import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata: Metadata = {
  title: 'Umang Shah - Computer Vision Engineer',
  description: 'Portfolio of Umang Shah - Computer Vision Engineer focused on AI research, applied ML, deep learning, VLMs, real-time CV systems, and production AI pipelines.',
  icons: {
    icon: '/placeholder-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {children}
          <Toaster 
            position="top-right"
            richColors
            theme="dark"
            toastOptions={{
              style: {
                background: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(37, 99, 235, 0.35)',
                color: 'white',
              },
            }}
          />
      </body>
    </html>
  )
}
