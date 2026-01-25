import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for testing the waters",
    features: [
      "1 QR code design",
      "Basic customization",
      "Standard QR codes",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Forever",
    price: "$29",
    description: "Everything you need, one-time payment",
    features: [
      "Unlimited QR codes",
      "Full design customization",
      "Premium templates",
      "RSVP tracking dashboard",
      "Analytics & insights",
      "Priority support",
      "No watermarks",
    ],
    cta: "Choose Forever",
    popular: true,
  },
  {
    name: "Premium",
    price: "$49",
    description: "For the ultimate wedding experience",
    features: [
      "Everything in Forever",
      "Custom domain",
      "Password protection",
      "Video QR codes",
      "White-glove setup",
      "Phone support",
    ],
    cta: "Go Premium",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="bg-card border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            No subscriptions. No hidden fees. Just beautiful QR codes for your wedding.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-background rounded-2xl border p-8 ${
                plan.popular
                  ? "border-accent shadow-lg ring-1 ring-accent/20"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-xs font-medium text-accent-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-serif text-xl font-medium text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="font-serif text-4xl font-medium text-foreground">
                  {plan.price}
                </span>
                {plan.price !== "Free" && (
                  <span className="text-muted-foreground ml-1">one-time</span>
                )}
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular ? "" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                size="lg"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
