import {
    ShieldCheck,
    Wrench,
    Clock3,
    BadgeDollarSign,
  } from "lucide-react";
  
  const features = [
    {
      icon: ShieldCheck,
      title: "Certified Technicians",
      desc: "Experienced professionals trained to handle all vehicle types.",
    },
    {
      icon: Wrench,
      title: "Modern Equipment",
      desc: "Advanced tools and diagnostics for accurate servicing.",
    },
    {
      icon: Clock3,
      title: "Fast Turnaround",
      desc: "Quick and reliable service without compromising quality.",
    },
    {
      icon: BadgeDollarSign,
      title: "Affordable Pricing",
      desc: "Transparent pricing with no hidden charges.",
    },
  ];
  
  export default function WhyChooseUs() {
    return (
      <section className="bg-[#FFF4E6] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center">
            <span className="text-[#F28C28] font-semibold">
              WHY CHOOSE US
            </span>
  
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
              AutoCare Advantages
            </h2>
          </div>
  
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
  
              return (
                <div
                  key={feature.title}
                  className="rounded-3xl bg-white p-10 shadow-xl"
                >
                  <Icon className="h-10 w-10 text-[#F28C28]" />
  
                  <h3 className="mt-6 text-2xl font-bold text-[#0F172A]">
                    {feature.title}
                  </h3>
  
                  <p className="mt-4 text-slate-600 font-semibold leading-8">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }