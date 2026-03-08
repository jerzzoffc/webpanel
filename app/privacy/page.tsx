/**
 * Create By Everlyn ` Amyhst.
 * Contact Me on wa.me/17426664866
 * Follow https://github.com/everlynnameyhst
 */

"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Shield } from "lucide-react"

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Introduction",
      content:
        "This Privacy Policy explains how Pterodactyl Panel Hosting ('we', 'us', 'our' or 'Company') collects, uses, discloses, and otherwise handles your personal information when you use our website and services.",
    },
    {
      title: "2. Information We Collect",
      content:
        "We collect information you provide directly, such as when you create an account, make a purchase, or contact us. This includes your name, email address, payment information, and server configuration preferences. We also automatically collect certain information about your device and browsing activity.",
    },
    {
      title: "3. How We Use Your Information",
      content:
        "We use your information to provide and improve our services, process payments, send you updates and marketing communications, and comply with legal obligations. Your server data is never shared with third parties without your consent, except as required by law.",
    },
    {
      title: "4. Data Security",
      content:
        "We implement industry-standard security measures including SSL encryption, firewalls, and secure data centers to protect your information. However, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.",
    },
    {
      title: "5. Cookies and Tracking",
      content:
        "We use cookies to enhance your experience on our website. These help us remember your preferences and understand how you use our service. You can control cookie settings through your browser, though this may limit some features.",
    },
    {
      title: "6. Third-Party Services",
      content:
        "We use third-party services for payment processing, analytics, and email delivery. These services have their own privacy policies. We ensure they meet our security and privacy standards before sharing any data.",
    },
    {
      title: "7. Data Retention",
      content:
        "We retain your data as long as your account is active or as needed to provide services. When you delete your account, we remove your data within 30 days, except where required by law. Backup data may take longer to delete.",
    },
    {
      title: "8. User Rights",
      content:
        "You have the right to access, correct, or delete your personal information. You can also opt-out of marketing communications at any time. Contact our support team to exercise these rights.",
    },
    {
      title: "9. International Data Transfers",
      content:
        "Your information may be transferred to, stored in, and processed in countries other than your country of residence. By using our service, you consent to such transfers. We ensure appropriate safeguards are in place.",
    },
    {
      title: "10. Children's Privacy",
      content:
        "Our services are not intended for children under 13 years old. We do not knowingly collect personal information from children. If we become aware of such collection, we will take steps to delete the information.",
    },
    {
      title: "11. Policy Changes",
      content:
        "We may update this Privacy Policy from time to time. We will notify you of significant changes via email or by posting a notice on our website. Your continued use of our service after changes constitutes acceptance.",
    },
    {
      title: "12. Contact Us",
      content:
        "If you have questions about this Privacy Policy or our privacy practices, please contact us at privacy@pterodactylpanel.com or through our support portal. We will respond to your inquiry within 30 days.",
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
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                <Shield size={32} className="text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Privacy Policy
            </h1>
            <p className="text-foreground/60">
              Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
          <div className="space-y-8">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/40 transition-all space-y-3"
              >
                <h2 className="text-xl md:text-2xl font-bold text-foreground">
                  {section.title}
                </h2>
                <p className="text-foreground/80 leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Your Privacy Matters to Us</h3>
            <p className="text-foreground/80">
              We are committed to protecting your privacy and ensuring transparency in how we handle your data. 
              If you have any concerns or questions about our privacy practices, please don't hesitate to contact us.
            </p>
            <a
              href="mailto:privacy@pterodactylpanel.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 text-primary rounded-xl hover:bg-primary/30 transition-colors font-semibold mt-4"
            >
              Contact Privacy Team
            </a>
          </div>

          {/* Terms Link */}
          <div className="mt-8 text-center text-foreground/60">
            <p>
              For our complete terms of service, please visit our{' '}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{' '}
              page.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
