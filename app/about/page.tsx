import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">About Kabbary</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your trusted destination for premium timepieces, where craftsmanship meets innovation and every second
              counts.
            </p>
            <div className="w-full h-64 relative rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('/luxury-watch-store-interior.png')`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-6">
                  Founded with a passion for exceptional timepieces, Kabbary is your premier online destination for
                  luxury watches. We believe that a watch is more than just a tool to tell time—it's a statement of
                  style, a mark of achievement, and a companion for life's most important moments.
                </p>
                <p className="text-muted-foreground mb-6">
                  Our carefully curated online collection features only the finest watches from the world's most
                  prestigious manufacturers. From classic dress watches to rugged dive timepieces, we deliver
                  exceptional timepieces directly to your doorstep with our secure cash-on-delivery service.
                </p>
                <div className="flex gap-4">
                  <Badge variant="secondary" className="text-sm">
                    Est. 2014
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    10+ Years Experience
                  </Badge>
                  <Badge variant="secondary" className="text-sm">
                    Authorized Dealer
                  </Badge>
                </div>
              </div>
              <div className="w-full h-80 relative rounded-lg overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('/watchmaker-crafting-timepiece.png')`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">✓</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Authenticity</h3>
                  <p className="text-muted-foreground">
                    Every timepiece comes with a guarantee of authenticity and full manufacturer warranty. We work
                    directly with authorized distributors.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Expertise</h3>
                  <p className="text-muted-foreground">
                    Our team of watch specialists provides expert guidance to help you find the perfect timepiece for
                    your needs and style.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground text-2xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">Service</h3>
                  <p className="text-muted-foreground">
                    From online consultation to delivery, we provide exceptional customer service and expert guidance
                    throughout your watch buying journey.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose Kabbary?</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Curated Selection</h3>
                  <p className="text-muted-foreground">
                    We handpick every watch in our collection, ensuring only the finest timepieces make it to our
                    customers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Cash on Delivery</h3>
                  <p className="text-muted-foreground">
                    Shop with confidence using our secure cash on delivery option. Pay only when your watch arrives at
                    your doorstep.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Online Expert Support</h3>
                  <p className="text-muted-foreground">
                    Our certified watch specialists provide professional consultation and guidance through WhatsApp and
                    online channels.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-primary-foreground text-sm font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Instant Notifications</h3>
                  <p className="text-muted-foreground">
                    Stay updated with WhatsApp notifications for order confirmations, shipping updates, and delivery
                    status.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Find Your Perfect Timepiece?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our collection or get in touch with our watch specialists for personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90">Browse Collection</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
