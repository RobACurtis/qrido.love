import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-primary-foreground sm:text-4xl md:text-5xl text-balance max-w-3xl">
            Ready to create your free QR code?
          </h2>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">
            No signup, no fees, no limits. Just beautiful QR codes for your wedding.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="text-base px-8 py-6 rounded-full bg-background text-foreground hover:bg-background/90 text-base px-8 py-6 rounded-full">
              <Link href="/generate">
                Get Started Free 
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
