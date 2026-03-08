/**
 * Create By Everlyn ` Amyhst.
 * Contact Me on wa.me/17426664866
 * Follow https://github.com/everlynnameyhst
 */

"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

import { ScrollAnimator } from "@/components/scroll-animator"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What is Pterodactyl Panel?",
      answer:
        "Pterodactyl Panel is a free, open-source game server management panel. We provide premium hosting of this panel with enterprise-grade infrastructure and 24/7 support.",
    },
    {
      question: "Can I upgrade or downgrade my plan anytime?",
      answer:
        "Yes! You can change your plan at any time. Upgrades take effect immediately, and downgrades will be reflected in your next billing cycle.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and cryptocurrency payments. All transactions are secure and encrypted.",
    },
    {
      question: "Is there a setup fee?",
      answer:
        "No, there are no hidden setup fees or installation charges. You only pay the monthly subscription price listed on our pricing page.",
    },
    {
      question: "What if my server goes down?",
      answer:
        "Our infrastructure has a 99.9% uptime SLA. In the unlikely event of downtime, you'll receive service credits. Our support team monitors all servers 24/7.",
    },
    {
      question: "Can I add more servers later?",
      answer:
        "Yes! Depending on your plan, you can upgrade to allow more servers. Or contact our support team for custom configurations to suit your needs.",
    },
    {
      question: "Do you offer DDoS protection?",
      answer:
        "Yes, DDoS protection is included in our Professional and Enterprise plans. Starter plan users can add it as an optional upgrade.",
    },
    {
      question: "How do I manage my servers?",
      answer:
        "You'll have access to our web-based Pterodactyl panel where you can manage users, allocate resources, configure servers, and monitor performance in real-time.",
    },
    {
      question: "What kind of games are supported?",
      answer:
        "Pterodactyl Panel supports virtually any game that can run on Linux or Windows, including Minecraft, CS:GO, Rust, ARK, Garry's Mod, and many more.",
    },
    {
      question: "Do you offer API access?",
      answer:
        "Yes, our Enterprise plan includes full API access. Professional and Starter plans have limited API access. Custom API access can be negotiated.",
    },
    {
      question: "What happens if I stop paying?",
      answer:
        "Your servers will be suspended after 7 days of non-payment. After 30 days, your data will be permanently deleted. We'll send multiple reminders before any action.",
    },
    {
      question: "Can I get a refund?",
      answer:
        "Yes, we offer a 30-day money-back guarantee if you're not completely satisfied with our service. No questions asked.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-20 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-30 animate-pulse pointer-events-none"></div>
        <div
          className="absolute bottom-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Header Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-foreground/60">
              Find answers to common questions about our Pterodactyl panel hosting service.
            </p>
          </div>
        </section>

        {/* FAQ Items */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:border-primary/40 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-6 md:px-8 py-5 flex items-center justify-between hover:bg-primary/5 transition-colors"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-foreground text-left">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={24}
                    className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openIndex === idx && (
                  <div className="px-6 md:px-8 pb-6 border-t border-border/30 pt-4">
                    <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <div className="text-center space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Still have questions?
              </h3>
              <p className="text-foreground/60 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our support team is available 24/7 to help.
              </p>
              <a
                href="mailto:support@pterodactylpanel.com"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl hover:scale-105 transition-all font-semibold mt-4"
              >
                Contact Support
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
