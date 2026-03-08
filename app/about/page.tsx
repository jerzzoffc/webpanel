/**
 * Create By Everlyn ` Amyhst.
 * Contact Me on wa.me/17426664866
 * Follow https://github.com/everlynnameyhst
 */

"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Shield, Zap, Users, Award, Globe, Heart } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Reliability",
      description: "99.9% uptime SLA with enterprise-grade infrastructure and redundancy.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Lightning-fast panel and server response times for the best user experience.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Built for gamers, by gamers. We understand what you need to succeed.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Continuous improvement and innovation in our service delivery.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Servers located worldwide to ensure optimal performance everywhere.",
    },
    {
      icon: Heart,
      title: "Support",
      description: "24/7 dedicated support team ready to help you anytime, anywhere.",
    },
  ]

  const timeline = [
    {
      year: "2019",
      title: "Founded",
      description: "Started as a passion project to provide premium Pterodactyl hosting.",
    },
    {
      year: "2020",
      title: "Expansion",
      description: "Launched support for multiple game types and expanded server locations.",
    },
    {
      year: "2021",
      title: "Scale",
      description: "Reached 10,000+ happy customers managing their game servers.",
    },
    {
      year: "2022",
      title: "Innovation",
      description: "Introduced advanced analytics, DDoS protection, and API access.",
    },
    {
      year: "2023",
      title: "Growth",
      description: "Expanded to 5 continents with 99.9% uptime guarantee.",
    },
    {
      year: "2024",
      title: "Future",
      description: "Continuing to innovate and provide the best service in the industry.",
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

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              About Pterodactyl Panel Hosting
            </h1>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              We're passionate about providing the best game server hosting experience with powerful tools and dedicated support.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="p-8 md:p-12 rounded-3xl bg-card/50 border border-border/50 space-y-4">
            <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              To empower gaming communities with reliable, affordable, and easy-to-use server hosting solutions. 
              We believe every gamer deserves access to professional-grade infrastructure without breaking the bank. 
              Our commitment is to deliver exceptional service, innovative features, and unmatched customer support.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/40 transition-all space-y-4 group hover:scale-105"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
            Our Journey
          </h2>
          <div className="space-y-8">
            {timeline.map((event, idx) => (
              <div
                key={idx}
                className="flex gap-6 md:gap-8 items-start group"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {idx + 1}
                  </div>
                  {idx < timeline.length - 1 && (
                    <div className="w-1 h-24 bg-gradient-to-b from-primary/50 to-transparent mt-2"></div>
                  )}
                </div>
                <div className="flex-1 pt-2 pb-8">
                  <p className="text-sm font-semibold text-primary mb-2">{event.year}</p>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{event.title}</h3>
                  <p className="text-foreground/70">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Happy Customers", value: "50,000+" },
              { label: "Servers Managed", value: "100,000+" },
              { label: "Uptime Guarantee", value: "99.9%" },
              { label: "Support Response", value: "<1 hour" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card/50 border border-border/50 text-center space-y-2 hover:border-primary/40 transition-all"
              >
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-foreground/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Join Our Community?
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Start hosting your game servers today with our reliable and affordable panel hosting.
            </p>
            <a
              href="/purchase"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl hover:scale-105 transition-all font-semibold"
            >
              Get Started Today
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
