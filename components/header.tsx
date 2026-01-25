"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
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

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            Features
          </Link>
          <Link href="/generate" className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
            Generate QR
          </Link>
        </div>

        {/* <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-sm">
            Log in
          </Button>
          <Button asChild className="text-sm">
            <Link href="/generate">
              Get Started
            </Link>
          </Button>
        </div> */}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4">
          <div className="flex flex-col gap-4">
            <Link
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/generate"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            >
              Generate QR
            </Link>
            {/* <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="ghost" className="text-sm justify-start">
                Log in
              </Button>
              <Button asChild className="text-sm">
                <Link href="/generate">
                  Get Started
                </Link>
              </Button>
            </div> */}
          </div>
        </div>
      )}
    </header>
  )
}
