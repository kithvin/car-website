"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Award, Users } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Customers" },
  { icon: Clock, value: "15+", label: "Years Experience" },
  { icon: Award, value: "100%", label: "Satisfaction" },
  { icon: Shield, value: "24/7", label: "Support" }
];

export default function About() {
  return (
    <section className="py-24 bg-[#FFF4E6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[#F28C28] font-semibold uppercase tracking-wide">About Us</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0F172A] mt-2 mb-6">
              Your Trusted Partner for Car Care
            </h2>
            <p className="text-slate-600 mb-6">
              With over 15 years of experience, we've built a reputation for excellence in auto repair and maintenance. Our certified technicians use the latest diagnostic equipment to ensure your vehicle receives the best care possible.
            </p>
            <p className="text-slate-600 mb-8">
              We believe in transparency, quality workmanship, and customer satisfaction. Every service comes with a warranty and detailed inspection report.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index}>
                  <stat.icon className="h-8 w-8 text-[#F28C28] mb-2" />
                  <div className="text-2xl font-bold text-[#0F172A]">{stat.value}</div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/mechanic.jpg"
                alt="Professional mechanic working on car"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}