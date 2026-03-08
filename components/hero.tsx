/**
 * Create By Everlyn ` Amyhst.
 * Contact Me on wa.me/17426664866
 * Follow https://github.com/everlynnameyhst
 */

"use client"
import Link from "next/link"
import { ScrollAnimator } from "./scroll-animator"
import { DiscordProfileCard } from "./discord-profile-card"
import Image from "next/image"
import { useEffect, useState } from "react"
import { 
  Sparkles, 
  ChevronDown, 
  Code2, 
  Palette, 
  Zap, 
  Target, 
  Star, 
  ArrowRight, 
  MessageCircle
} from "lucide-react"

const TypingText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text])

  return (
    <span className="typing-text">
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default function Hero() {
  const fullText = "Premium Pterodactyl hosting panel for game servers and applications. Manage unlimited servers with one powerful dashboard. Fast, secure, and reliable hosting solutions for your gaming community."

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-5 md:left-10 w-48 md:w-72 h-48 md:h-72 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div
          className="absolute bottom-20 right-5 md:right-10 w-48 md:w-72 h-48 md:h-72 bg-accent/15 rounded-full blur-3xl opacity-50 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/3 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-5xl w-full space-y-10 md:space-y-12">
        <ScrollAnimator>
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/30 hover:border-primary/50 transition-all duration-300 group cursor-pointer">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Welcome to Pterodactyl Panel Hosting</span>
            </div>
          </div>
        </ScrollAnimator>

        <div className="space-y-8 md:space-y-10">
          <ScrollAnimator delay={100}>
            <DiscordProfileCard
              bannerImage="https://lannytourl.vestia.icu/api/file/69264e03ef0f1355a89d2013.png"
              avatarImage="https://lannytourl.vestia.icu/api/file/6926fa67fdcdd67351cb6d10.png"
              username="Pterodactyl Panel"
              title="Premium Game Server Hosting"
              description="Professional panel hosting for game servers with unlimited management capabilities"
            />
          </ScrollAnimator>

          <ScrollAnimator delay={200}>
            <div className="relative bg-card/70 backdrop-blur-md rounded-3xl border border-border/50 p-6 md:p-8 shadow-2xl max-w-4xl mx-auto">
              {/* Decorative left bar with rounded corners */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-b from-primary to-accent rounded-l-3xl overflow-hidden">
                <div className="absolute inset-0 rounded-l-3xl"></div>
              </div>
              <div className="pl-6 md:pl-8">
                <p className="text-base sm:text-lg md:text-xl text-foreground/90 font-light leading-relaxed italic min-h-[120px]">
                  <TypingText text={fullText} />
                </p>
              </div>
            </div>
          </ScrollAnimator>
        </div>

        <ScrollAnimator delay={300}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 py-8">
            {[
              { label: "Fast Panel", desc: "Lightning Quick", icon: Code2, decorator: Zap },
              { label: "Reliable", desc: "99.9% Uptime", icon: Palette, decorator: Sparkles },
              { label: "Secure", desc: "Enterprise Grade", icon: Zap, decorator: Target },
              { label: "Support", desc: "24/7 Help", icon: Target, decorator: Star },
            ].map((concept, idx) => {
              const Icon = concept.icon
              const Decorator = concept.decorator
              return (
                <div
                  key={idx}
                  className="p-4 md:p-5 rounded-xl bg-card/70 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105 group cursor-pointer text-center space-y-2 relative overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.03] transition-opacity duration-300">
                    <Icon size={60} className="absolute right-2 bottom-2" />
                  </div>

                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent transition-all duration-300 relative">
                      <Icon size={22} className="text-primary group-hover:text-white transition-colors" />
                      <Decorator size={12} className="absolute -top-1 -right-1 text-accent animate-pulse" />
                    </div>
                    <div className="font-semibold text-sm text-foreground mt-2">{concept.label}</div>
                    <div className="text-xs text-foreground/60">{concept.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollAnimator>

        <ScrollAnimator delay={400}>
          <div className="flex flex-wrap gap-2 md:gap-3 items-center justify-center">
            {["Game Servers", "Panel Hosting", "Instant Setup", "Easy Management"].map((tag, idx) => (
              <div
                key={idx}
                className="px-3 md:px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30 hover:border-primary/50 transition-all flex items-center gap-2 group cursor-pointer hover:scale-105"
              >
                <Star size={14} className="text-primary" />
                <span className="text-xs md:text-sm font-medium text-primary">{tag}</span>
              </div>
            ))}
          </div>
        </ScrollAnimator>

        <ScrollAnimator delay={500}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 pt-4 md:pt-6">
            <Link
              href="/purchase"
              className="w-full sm:w-auto px-6 md:px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group backdrop-blur-sm"
            >
              <span>Buy Panel Now</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/faq"
              className="w-full sm:w-auto px-6 md:px-8 py-3 border border-primary/50 text-primary rounded-xl font-semibold hover:bg-primary/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group backdrop-blur-sm"
            >
              <span>View FAQ</span>
              <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </ScrollAnimator>
      </div>

      <div className="absolute bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-primary/50 z-10">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
