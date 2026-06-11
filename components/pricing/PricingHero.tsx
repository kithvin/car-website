// "use client";

// import { motion } from "framer-motion";
// import { BadgeDollarSign } from "lucide-react";

// export default function PricingHero() {
//   return (
//     <section className="relative overflow-hidden bg-[#FFF4E6] pt-15 pb-20">
//       <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

//       <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/15 blur-[150px]" />

//       <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
//         <div className="grid min-h-[75vh] items-center gap-16 lg:grid-cols-2">

//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-[#F28C28] shadow-lg">
//               <BadgeDollarSign className="h-5 w-5" />
//               Affordable Pricing Plans
//             </span>

//             <h1 className="mt-8 text-5xl font-bold leading-tight text-[#0F172A] lg:text-7xl">
//               Transparent
//               <br />
//               Pricing For
//               <br />
//               Every Driver
//             </h1>

//             <p className="mt-6 max-w-xl text-lg text-slate-600 font-semibold">
//               Choose the perfect service package for your vehicle.
//               Professional care, affordable prices, and trusted experts.
//             </p>

//             <div className="mt-8 flex flex-col gap-4 sm:flex-row">
//               <button className="rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-[#d97706]">
//                 View Packages
//               </button>

//               <button className="rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] hover:bg-white">
//                 Contact Us
//               </button>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//             className="relative flex justify-center"
//           >
//             <div className="absolute inset-0 scale-110 rounded-full " />

//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="relative z-10 w-full max-w-lg rounded-[30px]"
//             >
//               <source
//                 src="/videos/car-video2.mp4"
//                 type="video/mp4"
//               />
//             </video>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import { BadgeDollarSign } from "lucide-react";

export default function PricingHero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF4E6] pt-28 pb-20 lg:pt-32">
      {/* Orange Glow */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

      {/* Dark Glow */}
      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/15 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid min-h-[75vh] items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Side */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-[#F28C28] shadow-lg sm:text-base">
              <BadgeDollarSign className="h-5 w-5" />
              Affordable Pricing Plans
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-[#0F172A] sm:text-5xl lg:mt-8 lg:text-7xl">
              Transparent
              <br />
              Pricing For
              <br />
              Every Driver
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base font-semibold text-slate-600 sm:text-lg lg:mx-0">
              Choose the perfect service package for your vehicle.
              Professional care, affordable prices, and trusted experts.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button className="w-full rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] sm:w-auto">
                View Packages
              </button>

              <button className="w-full rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white sm:w-auto">
                Contact Us
              </button>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            className="relative order-first flex justify-center lg:order-last"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Glow */}
            <div className="absolute inset-0 scale-110 rounded-full" />

            <video
              autoPlay
              muted
              loop
              playsInline
              className="relative z-10 w-full max-w-[320px] rounded-[20px] sm:max-w-[420px] lg:max-w-lg lg:rounded-[30px]"
            >
              <source
                src="/videos/car-video3.mp4"
                type="video/mp4"
              />
            </video>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

