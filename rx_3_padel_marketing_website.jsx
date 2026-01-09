import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Trophy, Building2 } from "lucide-react";

export default function RX3PadelWebsite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* HERO */}
      <section className="relative flex items-center justify-center h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            RX3 <span className="text-emerald-500">Padel</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 mb-10">
            Premium padel clubs. Designed for performance. Built for community.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              className="rounded-2xl"
              onClick={() => window.open("https://matchpoint.com", "_blank")}
            >
              Book a Court
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl">
              Our Vision
            </Button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <h2 className="text-4xl font-semibold mb-6">About RX3 Padel</h2>
            <p className="text-neutral-300 leading-relaxed">
              RX3 Padel is a new generation of high-end padel clubs, launching in
              Bury St Edmunds and expanding nationwide. Our venues combine elite
              playing conditions with refined design, technology-led booking,
              and a strong social culture.
            </p>
          </div>
          <div className="bg-neutral-900 rounded-2xl p-8">
            <p className="text-neutral-400 italic">
              "Our ambition is to set the benchmark for padel in the UK — from
              court quality to member experience."
            </p>
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-neutral-900 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-16">Why RX3</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="rounded-2xl bg-neutral-950">
              <CardContent className="p-8">
                <Trophy className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="text-xl font-medium mb-2">Elite Courts</h3>
                <p className="text-neutral-400">
                  World-class courts, lighting, and surfaces engineered for
                  competition and consistency.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl bg-neutral-950">
              <CardContent className="p-8">
                <Building2 className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="text-xl font-medium mb-2">Premium Facilities</h3>
                <p className="text-neutral-400">
                  Upscale clubhouses, social spaces, coaching rooms and wellness
                  areas.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl bg-neutral-950">
              <CardContent className="p-8">
                <MapPin className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="text-xl font-medium mb-2">UK Expansion</h3>
                <p className="text-neutral-400">
                  Launching in Bury St Edmunds with a strategic multi-site rollout
                  across the UK.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="py-24 bg-neutral-950 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-semibold mb-6">Book Your Court</h2>
            <p className="text-neutral-300 mb-8">
              RX3 Padel uses a professional booking platform to manage court
              availability, payments, leagues and social play. Seamless access
              across all RX3 locations.
            </p>
            <Button
              size="lg"
              className="rounded-2xl"
              onClick={() => window.open("https://matchpoint.io", "_blank")}
            >
              Open Matchpoint Booking
            </Button>
          </div>
          <div className="bg-neutral-900 rounded-2xl p-10 text-neutral-400">
            <ul className="space-y-4">
              <li>• Real-time court availability</li>
              <li>• Membership & guest bookings</li>
              <li>• League & match organisation</li>
              <li>• Multi-club access across the UK</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-12">Our Locations</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="rounded-2xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-medium mb-2">Bury St Edmunds</h3>
              <p className="text-neutral-400">Flagship RX3 Padel club. Opening soon.</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-dashed">
            <CardContent className="p-8">
              <h3 className="text-2xl font-medium mb-2">Future UK Sites</h3>
              <p className="text-neutral-400">London • Midlands • North West • South East</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      
      <section className="py-24 bg-emerald-600 text-neutral-950 text-center px-6">
        <h2 className="text-4xl font-semibold mb-6">Join the RX3 Movement</h2>
        <p className="text-lg mb-8">
          Register your interest, partner with us, or be first to play.
        </p>
        <Button size="lg" className="rounded-2xl bg-neutral-950 text-neutral-100">
          Register Interest
        </Button>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-neutral-500 text-sm">
        © {new Date().getFullYear()} RX3 Padel. All rights reserved.
      </footer>
    </div>
  );
}
