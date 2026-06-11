"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative bg-[#FFF4E6] pt-40 pb-24">
      {/* Orange Glow */}
      <div className="absolute top-0 left-0 h-[300px] w-[300px] rounded-full bg-[#F28C28]/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-5 py-2 text-sm font-semibold text-[#F28C28] shadow-md">
            <ShieldCheck className="h-5 w-5" />
            Trusted Automotive Professionals
          </span>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-bold text-[#0F172A] sm:text-6xl lg:text-7xl">
            About
            <span className="text-[#F28C28]"> AutoCare</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-4xl text-lg leading-8 text-slate-600 font-semibold">
            AutoCare is a trusted automotive service center dedicated to
            delivering professional vehicle maintenance, diagnostics, repairs,
            and detailing services. Our experienced technicians combine modern
            technology with years of expertise to ensure every vehicle receives
            exceptional care and attention.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* <button className="rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706]">
              Book Service
            </button> */}
            <Link href="/contact">
              <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                Book Service
              </button>
            </Link>

            {/* <button className="rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white">
              Contact Us
            </button> */}

            <Link href="/services">
              <button className="w-full rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white sm:w-auto">
                Explore Services
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
