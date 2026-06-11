import {
    Wrench,
    Fuel,
    Disc,
    Battery,
    Car,
    ScanLine,
  } from "lucide-react";
  
  const services = [
    {
      icon: Wrench,
      title: "Engine Repair",
      description:
        "Professional engine diagnostics and repair solutions to keep your vehicle performing at its best.",
    },
    {
      icon: Fuel,
      title: "Oil Change",
      description:
        "Premium oil replacement services that improve engine efficiency and lifespan.",
    },
    {
      icon: Disc,
      title: "Brake Service",
      description:
        "Complete brake inspections, repairs, and replacements for maximum road safety.",
    },
    {
      icon: Battery,
      title: "Battery Replacement",
      description:
        "Reliable battery testing and replacement services for uninterrupted performance.",
    },
    {
      icon: ScanLine,
      title: "Diagnostics",
      description:
        "Advanced computerized diagnostics to identify and resolve vehicle issues quickly.",
    },
    {
      icon: Car,
      title: "Car Detailing",
      description:
        "Interior and exterior detailing services that restore your vehicle's showroom shine.",
    },
  ];
  
  export default function Services() {
    return (
      <section className="bg-[#FFF4E6] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Heading */}
          <div className="text-center">
            <span className="text-[#F28C28] font-semibold">
              OUR SERVICES
            </span>
  
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
              Complete Car Care Solutions
            </h2>
  
            <p className="mt-5 max-w-3xl mx-auto text-slate-600 font-semibold leading-8">
              From routine maintenance to advanced diagnostics and repairs,
              AutoCare delivers reliable automotive solutions for every vehicle.
            </p>
          </div>
  
          {/* Services Grid */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
  
              return (
                <div
                  key={service.title}
                  className="rounded-3xl bg-white p-10 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Icon */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F28C28]/10">
                    <Icon className="h-8 w-8 text-[#F28C28]" />
                  </div>
  
                  {/* Title */}
                  <h3 className="mt-6 text-3xl font-bold text-[#F28C28]">
                    {service.title}
                  </h3>
  
                  {/* Description */}
                  <p className="mt-5 leading-8 text-slate-600 font-semibold">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }