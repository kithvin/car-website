const process = [
    "Book Appointment",
    "Vehicle Inspection",
    "Repair & Service",
    "Quality Check",
  ];
  
  export default function ServiceProcess() {
    return (
      <section className="bg-[#FFF4E6] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="text-center text-4xl lg:text-5xl font-bold text-[#0F172A]">
            Our Process
          </h2>
  
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div
                key={step}
                className="rounded-3xl bg-white p-10 shadow-xl text-center"
              >
                <div className="text-5xl font-bold text-[#F28C28]">
                  0{index + 1}
                </div>
  
                <h3 className="mt-5 text-xl font-bold text-[#0F172A]">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }