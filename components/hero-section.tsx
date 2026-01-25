"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, QrCode } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-accent" />
            <span className="text-muted-foreground">Loved by 10,000+ couples worldwide</span>
          </div>

          {/* Headline */}
          <h1 className="max-w-4xl font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Beautiful QR codes for your special day
          </h1>

          {/* Subheadline */}
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl leading-relaxed">
            Create elegant, customizable QR codes that match your wedding aesthetic. 
            Perfect for invitations, RSVPs, registry links, and capturing memories.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <Button asChild size="lg" className="text-base px-8 py-6 rounded-full">
              <Link href="/generate">
                Create Your QR Code
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-base px-8 py-6 rounded-full bg-transparent">
              View Examples
            </Button>
          </div>
        </div>

        {/* QR Code Preview */}
        <div className="mt-20 flex justify-center">
          <div className="relative">
            {/* Main QR Card */}
            <div className="relative bg-card rounded-2xl border border-border p-8 shadow-lg">
              <div className="flex flex-col items-center gap-6">
                <div className="w-48 h-48 md:w-64 md:h-64 bg-secondary rounded-xl flex items-center justify-center">
                  <QrCode className="w-32 h-32 md:w-44 md:h-44 text-foreground" />
                </div>
                <div className="text-center">
                  <p className="font-serif text-lg font-medium text-foreground">Sarah & Michael</p>
                  <p className="text-sm text-muted-foreground">June 15, 2026</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
