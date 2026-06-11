"use client";

import { motion } from "framer-motion";

export default function ContactCTA() {
  return (
    <section className="bg-[#FFF4E6] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-[40px] bg-[#F28C28] p-10 text-center shadow-xl lg:p-16"
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Need Immediate Assistance?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold text-orange-100">
            Our experienced mechanics are ready to help keep your vehicle
            safe, reliable, and performing at its best.
          </p>

          <button className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-[#F28C28] transition hover:scale-105">
            Book Service Now
          </button>
        </motion.div>

      </div>
    </section>
  );
}

