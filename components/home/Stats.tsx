const stats = [
    { value: "15+", label: "Years Experience" },
    { value: "5000+", label: "Vehicles Serviced" },
    { value: "98%", label: "Customer Satisfaction" },
    { value: "24/7", label: "Customer Support" },
  ];
  
  export default function Stats() {
    return (
      <section className="bg-[#FFF4E6] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl bg-white p-10 shadow-xl text-center"
              >
                <h3 className="text-5xl font-bold text-[#F28C28]">
                  {stat.value}
                </h3>
  
                <p className="mt-5 text-slate-600 font-semibold">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }