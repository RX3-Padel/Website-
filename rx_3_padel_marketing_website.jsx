import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Trophy, Building2 } from "lucide-react";

export default function RX3PadelWebsite() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* HEADER (NEW LOGO) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/70 backdrop-blur border-b border-neutral-900">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" aria-label="RX3 Padel home" className="flex items-center">
            <img
              src="/rx3padel-logo-white-800.png"
              alt="RX3 Padel"
              className="h-10 w-auto"
            />
          </a>

          <div className="hidden md:flex gap-3">
            <Button
              size="sm"
              className="rounded-2xl"
              onClick={() => window.open("https://matchpoint.io", "_blank")}
            >
              Book a Court
            </Button>
            <Button size="sm" variant="outline" className="rounded-2xl">
              Our Vision
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex items-center justify-center h-screen px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Optional: keep the title text OR swap for logo */}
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
              onClick={() => window.open("https://matchpoint.io", "_blank")}
            >
