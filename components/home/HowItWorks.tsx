const steps = [
    "Book Service",
    "Vehicle Inspection",
    "Repair & Maintenance",
    "Delivery & Support",
  ];
  
  export default function HowItWorks() {
    return (
      <section className="bg-[#FFF4E6] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center">
            <span className="text-[#F28C28] font-semibold">
              HOW IT WORKS
            </span>
  
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
              Simple Service Process
            </h2>
          </div>
  
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className="rounded-3xl bg-white p-10 shadow-xl text-center"
              >
                <div className="text-6xl font-bold text-[#F28C28]">
                  0{index + 1}
                </div>
  
                <h3 className="mt-6 text-2xl font-bold text-[#0F172A]">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }