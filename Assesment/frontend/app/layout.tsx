import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Notes App - Your Personal Note Taking Solution',
  description: 'A modern, secure note-taking application built with Next.js and FastAPI',
  keywords: 'notes, note-taking, productivity, personal notes, secure notes',
  openGraph: {
    title: 'Notes App - Your Personal Note Taking Solution',
    description: 'A modern, secure note-taking application built with Next.js and FastAPI',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
