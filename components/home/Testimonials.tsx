const testimonials = [
  {
    name: "John Silva",
    role: "Toyota Corolla Owner",
    image: "/team/customer1.jpg",
    review:
      "Excellent service and professional staff. My vehicle runs perfectly after servicing. Highly recommended AutoCare for reliable maintenance.",
  },
  {
    name: "Kasun Perera",
    role: "Honda Civic Owner",
    image: "/team/customer2.jpg",
    review:
      "Fast turnaround time and transparent pricing. The team explained everything clearly and delivered outstanding results.",
  },
  {
    name: "Jehan Fernando",
    role: "Nissan X-Trail Owner",
    image: "/team/customer3.jpg",
    review:
      "Professional technicians and amazing customer support. AutoCare is now my go to service center for all vehicle needs.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#FFF4E6] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <span className="text-[#F28C28] font-semibold">TESTIMONIALS</span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
            What Our Customers Say
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-slate-600 font-semibold leading-8">
            Trusted by thousands of vehicle owners for reliable repairs,
            maintenance, diagnostics and detailing services.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl bg-white p-10 shadow-xl"
            >
              {/* Stars */}
              <div className="text-2xl text-[#F28C28] text-center md:text-left">
                ★★★★★
              </div>

              {/* Review */}
              <p className="mt-6 text-slate-600 font-semibold leading-8 text-center sm:text-left">
                "{item.review}"
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-bold text-[#0F172A]">{item.name}</h4>

                  <p className="text-sm text-[#F28C28] font-semibold">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
