import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CryptoVault – Trade the Future',
  description: "India's most trusted crypto platform",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="glow-blob glow-blob-1" />
        <div className="glow-blob glow-blob-2" />
        {children}
      </body>
    </html>
  )
}