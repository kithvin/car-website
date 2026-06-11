const services = [
  "Engine Repair",
  "Oil Change",
  "Brake Service",
  "Battery Replacement",
  "Car Detailing",
  "Diagnostics",
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#FFF4E6] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10 shadow-xl text-center sm:text-left"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F28C28]">
                {service}
              </h3>

              <p className="mt-10 sm:mt-5 leading-7 sm:leading-8 text-slate-600 font-semibold">
                Professional {service.toLowerCase()} services delivered
                by certified technicians using modern equipment.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}