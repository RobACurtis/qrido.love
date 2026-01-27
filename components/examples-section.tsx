import {
  Heart,
  Gift,
  Camera,
  Music,
  MapPin,
  FileText,
  MessageSquare,
  Calendar
} from 'lucide-react'

const examples = [
  {
    icon: Heart,
    title: "Wedding Website",
    description: "Link guests directly to your wedding website with all the details."
  },
  {
    icon: FileText,
    title: "RSVP Form",
    description: "Make it easy for guests to respond with a quick scan."
  },
  {
    icon: Gift,
    title: "Gift Registry",
    description: "Connect guests to your registry without awkward conversations."
  },
  {
    icon: Camera,
    title: "Photo Sharing",
    description: "Let guests upload photos to a shared album instantly."
  },
  {
    icon: Music,
    title: "Song Requests",
    description: "Collect song requests for your reception playlist."
  },
  {
    icon: MapPin,
    title: "Venue Directions",
    description: "Guide guests to your ceremony and reception locations."
  },
  {
    icon: Calendar,
    title: "Save the Date",
    description: "Let guests add your wedding to their calendar with one tap."
  },
  {
    icon: MessageSquare,
    title: "Guest Book",
    description: "Collect digital well-wishes and messages from your guests."
  }
]

export function ExamplesSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
            Perfect for every wedding detail
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From invitations to thank you cards, QR codes make it easy to share information with your guests.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {examples.map((example) => {
            const IconComponent = example.icon
            return (
              <div
                key={example.title}
                className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                  <IconComponent className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">
                    {example.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {example.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
