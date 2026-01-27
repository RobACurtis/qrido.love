"use client"

import Link from "next/link"
import Image from "next/image"

export function HomepageHeader() {
  return (
    <header className="bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <Image
                src="/heart.png"
                alt="QR I DO"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">QR I DO</span>
          </Link>

          {/* Tagline */}
          <p className="text-sm text-muted-foreground">
            Beautiful QR codes for weddings
          </p>
        </div>
      </div>
    </header>
  )
}
