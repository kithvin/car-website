
// "use client";

// import { motion } from "framer-motion";
// import { Phone, CalendarCheck } from "lucide-react";

// export default function ContactHero() {
//   return (
//     <section className="relative overflow-hidden bg-[#FFF4E6] pt-28 pb-20 lg:pt-4">
//       {/* Glow Effects */}
//       <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

//       <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/10 blur-[150px]" />

//       <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
//         <div className="grid items-center gap-12 lg:grid-cols-2">

//           {/* Left Side */}
//           <motion.div
//             className="text-center lg:text-left"
//             initial={{ opacity: 0, y: 60 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <span className="inline-flex items-center rounded-full border border-orange-100 bg-white px-5 py-2 text-sm font-semibold text-[#F28C28] shadow-lg">
//               Contact AutoCare
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight text-[#0F172A] sm:text-5xl lg:text-7xl">
//               Get In Touch
//               <br />
//               With Our Team
//             </h1>

//             <p className="mx-auto mt-6 max-w-xl text-lg font-semibold text-slate-600 lg:mx-0">
//               Need assistance with your vehicle? Our professional team
//               is ready to help with repairs, maintenance, diagnostics,
//               and bookings.
//             </p>

//             <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
//               <button className="flex items-center justify-center gap-2 rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-[#d97706]">
//                 <Phone className="h-5 w-5" />
//                 Call Us
//               </button>

//               <button className="flex items-center justify-center gap-2 rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition hover:bg-white">
//                 <CalendarCheck className="h-5 w-5" />
//                 Book Service
//               </button>
//             </div>
//           </motion.div>

//           {/* Right Side */}
//           <motion.div
//             className="flex justify-center"
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-lg"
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
import { Phone, CalendarCheck } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF4E6] pt-32 pb-8 lg:pt-36 lg:pb-20">
      {/* Orange Glow */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#F28C28]/25 blur-[150px]" />

      {/* Dark Glow */}
      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-[#0F172A]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">

          {/* Video First on Mobile */}
          <motion.div
            className="order-first flex justify-center lg:order-last"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full max-w-[220px] sm:max-w-[280px] lg:max-w-lg"
            >
              <source
                src="/videos/car-video3 (2).mp4"
                type="video/mp4"
              />
            </video>
          </motion.div>

          {/* Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center rounded-full border border-orange-100 bg-white px-5 py-2 text-sm font-semibold text-[#F28C28] shadow-lg">
              Contact AutoCare
            </span>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-[#0F172A] sm:text-5xl lg:mt-6 lg:text-7xl">
              Get In Touch
              <br />
              With Our Team
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base font-semibold text-slate-600 sm:text-lg lg:mx-0">
              Need assistance with your vehicle? Our professional team
              is ready to help with repairs, maintenance, diagnostics,
              and bookings.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-2 rounded-full bg-[#F28C28] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706]">
                <Phone className="h-5 w-5" />
                Call Us
              </button>

              <button className="flex items-center justify-center gap-2 rounded-full border border-[#F28C28]/30 px-8 py-4 font-semibold text-[#0F172A] transition-all duration-300 hover:bg-white">
                <CalendarCheck className="h-5 w-5" />
                Book Service
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

