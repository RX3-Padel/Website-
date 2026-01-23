import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Trophy, Building2 } from "lucide-react";

const BOOKING_URL = "https://matchpoint.io";

// If you uploaded a logo to the repo root/public path on Vercel, keep this.
// If your logo lives somewhere else, tell me the filename and I’ll adjust.
const LOGO_SRC = "/rx3padel-logo-white-800.png";

const FEATURES = [
  {
    icon: Trophy,
    title: "Elite Courts",
    body: "World-class courts, lighting, and surfaces engineered for competition and consistency.",
  },
  {
    icon: Building2,
    title: "Premium Facilities",
    body: "Upscale clubhouses, social spaces, coaching rooms and wellness areas.",
  },
  {
    icon: MapPin,
    title: "UK Expansion",
    body: "Launching in Bury St Edmunds with a strategic multi-site rollout across the UK.",
  },
];

const LOCATIONS = [
  {
    title: "Bury St Edmunds",
    body: "Flagship RX3 Padel club. Opening soon.",
    variant: "solid",
  },
  {
    title: "Future UK Sites",
    body: "London • Midlands • North West • South East",
    variant: "dashed",
  },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Container({ children, className = "" }) {
  return <div className={`max-w-6xl mx-auto px-6 ${className}`}>{children}</div>;
}

function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`py-24 ${className}`}>
      {children}
    </section>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/70 backdrop-blur border-b border-neutral-900">
      <Container className="py-4 flex items-center justify-between">
        <a href="/" aria-label="RX3 Padel home" className="flex items-center gap-3">
          <img src={LOGO_SRC} alt="RX3 Padel" className="h-9 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            className="rounded-2xl"
            onClick={() => scrollToId("about")}
          >
            Our Vision
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="rounded-2xl"
            onClick={() => scrollToId("locations")}
          >
            Locations
          </Button>
          <Button
            size="sm"
            className="rounded-2xl"
            onClick={() => window.open(BOOKING_URL, "_blank")}
          >
            Book a Court
          </Button>
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-6 text-center pt-28">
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
            onClick={() => window.open(BOOKING_URL, "_blank")}
          >
            Book a Court
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-2xl"
            onClick={() => scrollToId("about")}
          >
            Our Vision
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <Section id="about">
      <Container>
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
              “Our ambition is to set the benchmark for padel in the UK — from court
              quality to member experience.”
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

function FeatureCard({ icon: Icon, title, body }) {
  return (
    <Card className="rounded-2xl bg-neutral-950 border-neutral-800">
      <CardContent className="p-8">
        <Icon className="h-10 w-10 text-emerald-500 mb-4" />
        <h3 className="text-xl font-medium mb-2">{title}</h3>
        <p className="text-neutral-400">{body}</p>
      </CardContent>
    </Card>
  );
}

function Features() {
  return (
    <Section id="features" className="bg-neutral-900">
      <Container>
        <h2 className="text-4xl font-semibold text-center mb-16">Why RX3</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} body={f.body} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Booking() {
  return (
    <Section id="booking">
      <Container>
        <div className="grid md:grid-cols-2 gap-12 items-center">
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
              onClick={() => window.open(BOOKING_URL, "_blank")}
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
      </Container>
    </Section>
  );
}

function LocationCard({ title, body, variant }) {
  const cardClass =
    variant === "dashed"
      ? "rounded-2xl border-dashed border-neutral-700 bg-transparent"
      : "rounded-2xl bg-neutral-900 border-neutral-800";

  return (
    <Card className={cardClass}>
      <CardContent className="p-8">
        <h3 className="text-2xl font-medium mb-2">{title}</h3>
        <p className="text-neutral-400">{body}</p>
      </CardContent>
    </Card>
  );
}

function Locations() {
  return (
    <Section id="locations">
      <Container>
        <h2 className="text-4xl font-semibold mb-12">Our Locations</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {LOCATIONS.map((l) => (
            <LocationCard
              key={l.title}
              title={l.title}
              body={l.body}
              variant={l.variant}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function CTA() {
  return (
    <section className="py-24 bg-emerald-600 text-neutral-950 text-center px-6">
      <h2 className="text-4xl font-semibold mb-6">Join the RX3 Movement</h2>
      <p className="text-lg mb-8">
        Register your interest, partner with us, or be first to play.
      </p>
      <Button
        size="lg"
        className="rounded-2xl bg-neutral-950 text-neutral-100"
        onClick={() => alert("Tell me where you want this to go (form/email) and I’ll wire it up.")}
      >
        Register Interest
      </Button>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 text-center text-neutral-500 text-sm border-t border-neutral-900">
      © {new Date().getFullYear()} RX3 Padel. All rights reserved.
    </footer>
  );
}

export default function RX3PadelWebsite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <Header />
      <Hero />
      <About />
      <Features />
      <Booking />
      <Locations />
      <CTA />
      <Footer />
    </div>
  );
}
