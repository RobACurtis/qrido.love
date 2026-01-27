'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "Is this really free?",
    answer: "Yes, completely free. No hidden fees, no premium tiers, no signup required. Create and download as many QR codes as you need."
  },
  {
    question: "What file format do I get?",
    answer: "You'll receive a high-quality PNG file that's perfect for printing on invitations, place cards, signage, and more."
  },
  {
    question: "Will my QR code expire?",
    answer: "No. QR codes are just a visual way to encode a URL or text. They don't expire and will work forever as long as the destination link is active."
  },
  {
    question: "Can I use this for other events?",
    answer: "While we've designed the colors and icons with weddings in mind, you can use these QR codes for any occasion - engagement parties, bridal showers, anniversaries, and more."
  },
  {
    question: "What size should I print my QR code?",
    answer: "For best results, print your QR code at least 1 inch (2.5cm) square. Larger is always better for easy scanning. The PNG we provide is high-resolution enough for any print size."
  },
  {
    question: "Do you store my data?",
    answer: "No. Your QR codes are generated entirely in your browser. We don't store, track, or have access to the URLs or text you encode."
  }
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about creating QR codes for your wedding.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
