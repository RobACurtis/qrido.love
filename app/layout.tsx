import React from "react"
import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"
import Script from 'next/script'
import { AuthProvider } from "@/lib/auth-context"
import './globals.css'

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: 'QRIDO - Beautiful QR Codes for Your Wedding',
    template: '%s | QRIDO'
  },
  description: 'Create elegant, customizable QR codes for your wedding invitations, RSVPs, and special moments. Free online QR code generator with wedding-themed designs and colors.',
  keywords: ['QR code generator', 'wedding QR codes', 'custom QR codes', 'wedding invitations', 'RSVP QR codes', 'wedding website QR', 'free QR generator'],
  authors: [{ name: 'QRIDO' }],
  creator: 'QRIDO',
  publisher: 'QRIDO',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/heart.png',
    apple: '/heart.png',
    shortcut: '/heart.png',
  },
  metadataBase: new URL('https://qrido.love'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://qrido.love',
    siteName: 'QRIDO',
    title: 'QRIDO - Beautiful QR Codes for Your Wedding',
    description: 'Create elegant, customizable QR codes for your wedding invitations, RSVPs, and special moments. Free online QR code generator with wedding-themed designs.',
    images: [
      {
        url: '/heart.png',
        width: 1200,
        height: 630,
        alt: 'QRIDO - Wedding QR Code Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QRIDO - Beautiful QR Codes for Your Wedding',
    description: 'Create elegant, customizable QR codes for your wedding invitations, RSVPs, and special moments.',
    images: ['/heart.png'],
    creator: '@qrido',
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PHPBPT9H7X"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PHPBPT9H7X');
          `}
        </Script>
      </body>
    </html>
  )
}
