import { Heart, Palette, Share2, QrCode, Smartphone, Lock } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Custom Designs",
    description: "Match your wedding colors, add your monogram, and create QR codes that complement your invitation suite.",
  },
  {
    icon: Share2,
    title: "Easy Sharing",
    description: "Share your wedding website, photo gallery, registry, and event details with a single scan.",
  },
  {
    icon: Heart,
    title: "RSVP Tracking",
    description: "Let guests RSVP instantly and track responses in real-time through your personalized dashboard.",
  },
  {
    icon: QrCode,
    title: "Multiple Codes",
    description: "Create separate codes for different purposes - one for RSVPs, another for your registry, and more.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "QR codes link to beautiful, mobile-friendly pages that work perfectly on any device.",
  },
  {
    icon: Lock,
    title: "Privacy Controls",
    description: "Control who sees what with password protection and guest-list only access options.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            Everything you need for the perfect wedding QR
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From custom designs to seamless sharing, we have you covered.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-background rounded-xl border border-border p-8 hover:border-accent/50 transition-all duration-300"
            >
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary">
                <feature.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
