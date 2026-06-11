
"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Number",
    value: "+94 77 123 4567",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "info@autocare.lk",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Colombo, Sri Lanka",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-[#FFF4E6] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-orange-100 bg-white p-8 text-center shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F28C28]/10">
                  <Icon className="h-8 w-8 text-[#F28C28]" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#0F172A]">
                  {item.title}
                </h3>

                <p className="mt-3 font-semibold text-slate-600">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

