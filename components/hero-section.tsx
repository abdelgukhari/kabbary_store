import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-muted to-background py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Premium Timepieces at
            <span className="text-primary block">Kabbary</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Discover our carefully curated collection of premium watches at Kabbary. Each timepiece represents
            exceptional quality, precision craftsmanship, and timeless style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/#products">Shop Collection</Link>
            </Button>
            <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-muted bg-transparent">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('/luxury-watch-collection.png')`,
          }}
        />
      </div>
    </section>
  )
}
