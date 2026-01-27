import { Sparkles, Zap, Download, Palette } from 'lucide-react'

const reasons = [
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Create your QR code in seconds. No waiting, no processing delays."
  },
  {
    icon: Palette,
    title: "Wedding-Themed Colors",
    description: "Choose from 10 elegant colors designed to match any wedding aesthetic."
  },
  {
    icon: Sparkles,
    title: "Beautiful Icons",
    description: "Add hearts, crosses, rings, and more to personalize your QR code."
  },
  {
    icon: Download,
    title: "Free Downloads",
    description: "Download high-quality PNG files instantly. No signup or payment required."
  }
]

export function WhySection() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
            Why couples love QR I DO
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The simplest way to create elegant QR codes for your wedding day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((reason) => {
            const IconComponent = reason.icon
            return (
              <div
                key={reason.title}
                className="bg-card rounded-xl border border-border p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
