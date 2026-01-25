const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up in seconds and start customizing your wedding QR codes right away.",
  },
  {
    number: "02",
    title: "Design Your Code",
    description: "Choose colors, add your names or monogram, and match your wedding theme perfectly.",
  },
  {
    number: "03",
    title: "Add Your Links",
    description: "Connect your wedding website, RSVP form, photo gallery, registry, or any other page.",
  },
  {
    number: "04",
    title: "Share with Guests",
    description: "Download your QR code for print or share digitally. Watch the magic happen.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            Simple as saying {"\""}I do{"\""}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Get your wedding QR codes ready in just four easy steps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-border -translate-x-8" />
              )}
              
              <div className="flex flex-col">
                <span className="font-serif text-4xl font-medium text-accent/40 mb-4">
                  {step.number}
                </span>
                <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
