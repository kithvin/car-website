import Link from "next/link";

export default function ServiceHero() {
  return (
    <section className="bg-[#FFF4E6] pt-8 sm:pt-32 lg:pt-15 pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-4">
        <div className="grid items-center gap-10 lg:gap-25 lg:grid-cols-2">
          {/* Left Side */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <span className="text-[#F28C28] font-semibold block text-center md:text-left md:inline">
              OUR SERVICES
            </span>

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-[#0F172A]">
              Professional Car
              <br />
              Care Solutions
            </h1>

            <p className="mt-6 leading-8 text-slate-600 font-semibold text-center sm:text-left">
              Comprehensive vehicle maintenance, repairs, diagnostics, detailing
              and performance services for every vehicle.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* <button className="w-full sm:w-auto rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg hover:bg-[#d97706] transition">
                Book Service
              </button> */}

              <Link href="/contact">
                <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                  Book Service
                </button>
              </Link>

              {/* <button className="w-full sm:w-auto rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] hover:bg-white transition">
                View Services
              </button> */}

              {/* <Link href="/ServicesGrid">
                <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                  Book Service
                </button>
              </Link> */}

              <Link
                href="#services-grid"
                className="w-full sm:w-auto rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] hover:bg-white transition inline-flex items-center justify-center"
              >
                View Services
              </Link>
            </div>
          </div>

          {/* Right Side Video */}
          <div className="overflow-hidden rounded-[30px] order-1 lg:order-2">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[550px] sm:h-[400px] md:h-[500px] lg:h-[750px] object-cover"
            >
              <source src="/videos/car-video2.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
