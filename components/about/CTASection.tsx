export default function CTASection() {
  return (
    <section className="bg-[#F28C28] py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl lg:text-6xl font-bold text-white">
          Ready To Service Your Vehicle?
        </h2>

        <p className="mt-6 text-lg text-white/90">
          Book your appointment today and let our certified experts
          keep your vehicle running at peak performance.
        </p>

        <div className="mt-10 flex flex-col gap-4 justify-center sm:flex-row">
          <button className="rounded-full bg-white px-8 py-4 font-semibold text-[#F28C28] transition hover:scale-105">
            Book Service
          </button>

          <button className="rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#F28C28]">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}