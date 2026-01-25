import React from "react"
import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display, Dancing_Script } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"
import './globals.css'

const _dmSans = DM_Sans({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });
const dancingScript = Dancing_Script({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'QRIDO - Beautiful QR Codes for Your Wedding',
  description: 'Create elegant, customizable QR codes for your wedding invitations, RSVPs, and special moments.',
  generator: 'v0.app',
  icons: {
    icon: '/heart-white.png',
    apple: '/heart-white.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
