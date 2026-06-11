"use client";

import PricingHero from "./PricingHero";
import PricingCard from "./PricingCard";

const pricingPlans = [
  {
    title: "Basic Service",
    price: "$49",
    description: "Perfect for regular vehicle maintenance.",
    features: [
      "Oil Change",
      "Fluid Check",
      "Brake Inspection",
      "Battery Check",
    ],
  },
  {
    title: "Standard Service",
    price: "$99",
    description: "Comprehensive service for better performance.",
    popular: true,
    features: [
      "Everything in Basic",
      "Engine Diagnostics",
      "Wheel Alignment",
      "Air Filter Replacement",
    ],
  },
  {
    title: "Premium Service",
    price: "$149",
    description: "Complete vehicle care and protection.",
    features: [
      "Everything in Standard",
      "AC Inspection",
      "Full Car Wash",
      "Priority Support",
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <PricingHero />

      <section className="bg-[#FFF4E6] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="text-center">
            <span className="rounded-full border font-semibold border-orange-200 bg-white px-5 py-2 font-medium text-[#F28C28]">
              Pricing Packages
            </span>

            <h2 className="mt-6 text-4xl font-bold text-[#0F172A] sm:text-5xl">
              Affordable Car Service Packages
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 font-semibold">
              Choose the perfect maintenance package for your vehicle.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                title={plan.title}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                popular={plan.popular}
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}