import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "QRIDO made our invitations so modern and elegant. Guests loved scanning to RSVP!",
    author: "Emily & James",
    location: "San Francisco, CA",
    rating: 5,
  },
  {
    quote: "The customization options were incredible. Our QR codes matched our wedding colors perfectly.",
    author: "Maria & David",
    location: "Austin, TX",
    rating: 5,
  },
  {
    quote: "So easy to use and the tracking dashboard was a lifesaver for managing RSVPs.",
    author: "Priya & Raj",
    location: "New York, NY",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            Loved by couples everywhere
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Join thousands of happy couples who made their weddings smarter with QRIDO.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-card rounded-xl border border-border p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-accent fill-accent"
                  />
                ))}
              </div>
              <blockquote className="text-foreground leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div>
                <p className="font-serif font-medium text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
