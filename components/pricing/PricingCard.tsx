"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export default function PricingCard({
  title,
  price,
  description,
  features,
  popular,
}: PricingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-3xl bg-white p-8 shadow-xl ${
        popular
          ? "border-2 border-[#F28C28]"
          : "border border-orange-100"
      }`}
    >
      {popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#F28C28] px-4 py-2 text-sm font-semibold text-white">
          Most Popular
        </span>
      )}

      <h3 className="text-3xl font-bold text-[#0F172A]">
        {title}
      </h3>

      <p className="mt-4 text-slate-600 font-semibold">
        {description}
      </p>

      <div className="mt-6">
        <span className="text-6xl font-bold text-[#0F172A]">
          {price}
        </span>

        <span className="text-slate-500 font-semibold"> / service</span>
      </div>

      <ul className="mt-8 space-y-4">
        {features.map((feature, index) => (
          <li
            key={index}
            className="flex items-center font-semibold gap-3 text-lg text-slate-700"
          >
            <Check className="h-5 w-5 text-[#F28C28]" />
            {feature}
          </li>
        ))}
      </ul>

      <button className="mt-10 w-full rounded-full bg-[#F28C28] px-6 py-4 font-semibold text-white transition hover:bg-[#d97706]">
        Choose Plan
      </button>
    </motion.div>
  );
}