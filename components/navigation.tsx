"use client"

import { Home, Zap, HelpCircle, Info, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/purchase", icon: Zap, label: "Purchase" },
    { href: "/faq", icon: HelpCircle, label: "FAQ" },
    { href: "/about", icon: Info, label: "About" },
  ]

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 md:hidden backdrop-blur-xl border-t border-primary/40 z-50 rounded-t-3xl shadow-2xl shadow-primary/20 bg-gradient-to-t from-background/95 to-background/90"
    >
      <div className="flex items-center justify-around h-20 px-2 rounded-t-3xl">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center w-full h-full gap-1.5 transition-all duration-300 ${
                isActive
                  ? "text-primary border-t-2 border-primary bg-gradient-to-b from-primary/15 to-transparent"
                  : "text-foreground/50 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={2} />
              <span className="text-xs font-semibold">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
