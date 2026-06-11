// "use client";

// import { motion } from "framer-motion";
// import { BadgeCheck } from "lucide-react";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen overflow-hidden bg-[#FFF4E6]">
//       {/* Orange Glow */}
//       <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

//       {/* Dark Glow */}
//       <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#0F172A]/15 blur-[150px]" />

//       {/* Grid */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1d6b720_1px,transparent_1px),linear-gradient(to_bottom,#f1d6b720_1px,transparent_1px)] bg-[size:50px_50px]" />

//       <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-20 items-center min-h-screen">
//           {/* Left Side */}
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg border border-orange-100 text-[#F28C28] font-semibold">
//               <BadgeCheck className="w-5 h-5" />
//               Trusted By 10,000+ Drivers
//             </span>

//             <h1 className="mt-8 text-5xl lg:text-7xl font-bold leading-tight text-[#0F172A]">
//               Premium Car
//               <br />
//               Service &
//               <br />
//               Repairs
//             </h1>

//             <p className="mt-6 text-lg text-slate-600 max-w-xl">
//               Expert vehicle maintenance, diagnostics, repairs, and detailing
//               services to keep your car running at its best.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-8">
//               <button className="px-8 py-4 rounded-full bg-[#F28C28] text-white font-semibold hover:bg-[#d97706] transition-all duration-300 shadow-lg cursor-pointer">
//                 Book Service
//               </button>

//               <button className="px-8 font-semibold py-4 rounded-full border border-[#F28C28]/30 text-[#0F172A] hover:bg-white transition-all duration-300 cursor-pointer">
//                 Explore Services
//               </button>
//             </div>
//           </motion.div>

//           {/* Right Side */}
//           <motion.div
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//             className="relative"
//           >
//             {/* Glow Behind Character */}
//             <div className="absolute inset-0 bg-[#F28C28]/20 blur-3xl rounded-full scale-110" />

//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="relative z-10 w-full rounded-[30px]"
//             >
//               <source src="/videos/car-video.mp4" type="video/mp4" />
//             </video>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import { motion } from "framer-motion";
// import { BadgeCheck } from "lucide-react";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen overflow-hidden bg-[#FFF4E6]">
//       {/* Orange Glow */}
//       <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

//       {/* Dark Glow */}
//       <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/15 blur-[150px]" />

//       {/* Grid */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1d6b720_1px,transparent_1px),linear-gradient(to_bottom,#f1d6b720_1px,transparent_1px)] bg-[size:50px_50px]" />

//       <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
//         <div className="grid min-h-screen items-center gap-12 pt-32 pb-16 lg:grid-cols-2 lg:gap-20 lg:pt-0">
//           {/* Left Side */}
//           <motion.div
//             className="text-center lg:text-left"
//             initial={{ opacity: 0, y: 60 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-[#F28C28] shadow-lg sm:text-base">
//               <BadgeCheck className="h-5 w-5" />
//               Trusted By 10,000+ Drivers
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[#0F172A] sm:text-5xl lg:mt-8 lg:text-7xl">
//               Premium Car
//               <br />
//               Service &
//               <br />
//               Repairs
//             </h1>

//             <p className="mx-auto mt-5 max-w-xl text-base text-slate-600 sm:text-lg lg:mx-0">
//               Expert vehicle maintenance, diagnostics, repairs, and detailing
//               services to keep your car running at its best.
//             </p>

//             <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
//               <button className="w-full cursor-pointer rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
//                 Book Service
//               </button>

//               <button className="w-full cursor-pointer rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white sm:w-auto">
//                 Explore Services
//               </button>
//             </div>
//           </motion.div>

//           {/* Right Side */}
//           <motion.div
//             className="relative order-first lg:order-last"
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//           >
//             {/* Glow Behind Character */}
//             <div className="absolute inset-0 scale-110 rounded-full bg-[#F28C28]/20 blur-3xl" />

//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="relative z-10 mx-auto w-full max-w-md rounded-[20px] lg:max-w-full lg:rounded-[30px]"
//             >
//               <source src="/videos/car-video.mp4" type="video/mp4" />
//             </video>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FFF4E6]">
      {/* Orange Glow */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

      {/* Dark Glow */}
      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/15 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid min-h-screen items-center gap-12 pt-32 pb-16 lg:grid-cols-2 lg:gap-20 lg:pt-28">
          {/* Left Side */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-[#F28C28] shadow-lg sm:text-base">
              <BadgeCheck className="h-5 w-5" />
              Trusted By 10,000+ Drivers
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[#0F172A] sm:text-5xl lg:mt-8 lg:text-7xl">
              Premium Car
              <br />
              Service &
              <br />
              Repairs
            </h1>

            <p className="mx-auto mt-5 font-semibold max-w-xl text-base text-slate-600 sm:text-lg lg:mx-0">
              Expert vehicle maintenance, diagnostics, repairs, and detailing
              services to keep your car running at its best.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              {/* <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                Book Service
              </button> */}
              <Link href="/contact">
                <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                  Book Service
                </button>
              </Link>

              {/* <button className="w-full rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white sm:w-auto">
                Explore Services
              </button> */}

              <Link href="/services">
                <button className="w-full rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white sm:w-auto">
                  Explore Services
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            className="relative order-first lg:order-last"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Glow Behind Video */}
            <div className="absolute inset-0 scale-110 rounded-full" />

            <video
              autoPlay
              muted
              loop
              playsInline
              className="relative z-10 mx-auto w-full max-w-md rounded-[20px] lg:max-w-full lg:rounded-[30px]"
            >
              <source src="/videos/car-video.mp4" type="video/mp4" />
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
