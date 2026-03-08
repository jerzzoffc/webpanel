import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pterodactyl Panel | Premium Hosting Solution",
  description:
    "Premium Pterodactyl panel hosting services. Get your gaming server management panel today with reliable performance and 24/7 support.",
  generator: "Pterodactyl Panel Hosting",
  icons: {
    icon: [
      {
        url: "https://files.catbox.moe/r7sxqj.jpg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "https://files.catbox.moe/r7sxqj.jpg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "https://files.catbox.moe/r7sxqj.jpg",
        type: "image/svg+xml",
      },
    ],
    apple: "https://files.catbox.moe/r7sxqj.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth-custom">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  )
}
