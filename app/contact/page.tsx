"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-6">Contact Kabbary</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get in touch with our watch specialists for personalized recommendations, service inquiries, or any
              questions about our timepieces.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-card-foreground">Send us a Message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Watch inquiry" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your watch preferences or any questions you have..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">Send Message</Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Get in Touch</h3>
                    <div className="space-y-3 text-muted-foreground">
                      <p>📞 +201029699335</p>
                      <p>✉️ info@kabbary.com</p>
                      <p>🌐 Online Store - Worldwide Shipping</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Customer Service Hours</h3>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span>9:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>10:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>12:00 PM - 5:00 PM</span>
                      </div>
                      <p className="text-sm mt-3 italic">All times are Egypt Standard Time (EET)</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-4">Our Services</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Online Watch Sales & Consultation</li>
                      <li>• Virtual Watch Authentication</li>
                      <li>• Worldwide Shipping & Delivery</li>
                      <li>• Cash on Delivery (COD)</li>
                      <li>• WhatsApp Customer Support</li>
                      <li>• Watch Care & Maintenance Guidance</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Contact */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Prefer WhatsApp?</h2>
          <p className="text-muted-foreground mb-6">Get instant responses from our watch specialists via WhatsApp</p>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={() => window.open("https://wa.me/201029699335", "_blank")}
          >
            💬 Chat on WhatsApp
          </Button>
        </div>
      </section>
    </div>
  )
}
