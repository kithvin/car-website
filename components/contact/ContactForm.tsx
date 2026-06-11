// "use client";

// import { motion } from "framer-motion";

// export default function ContactForm() {
//   return (
//     <section className="bg-[#FFF4E6] py-20">
//       <div className="mx-auto max-w-4xl px-6 lg:px-10">
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="rounded-3xl border border-orange-100 bg-white p-8 shadow-xl lg:p-12"
//         >
//           <div className="text-center">
//             <h2 className="text-4xl font-bold text-[#0F172A]">
//               Send Us A Message
//             </h2>

//             <p className="mt-4 font-semibold text-slate-600">
//               Fill out the form and we'll contact you shortly.
//             </p>
//           </div>

//           <form className="mt-10 space-y-6">
//             <div className="grid gap-6 md:grid-cols-2">
//               <input
//                 type="text"
//                 placeholder="First Name"
//                 className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-[#F28C28]"
//               />

//               <input
//                 type="text"
//                 placeholder="Last Name"
//                 className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-[#F28C28]"
//               />
//             </div>

//             <div className="grid gap-6 md:grid-cols-2">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-[#F28C28]"
//               />

//               <input
//                 type="tel"
//                 placeholder="Phone Number"
//                 className="rounded-2xl border border-slate-200 p-4 outline-none focus:border-[#F28C28]"
//               />
//             </div>

//             <select className="w-full rounded-2xl border border-slate-200 p-4 font-semibold outline-none focus:border-[#F28C28]">
//               <option>Select Service</option>
//               <option>Engine Repair</option>
//               <option>Oil Change</option>
//               <option>Brake Service</option>
//               <option>AC Repair</option>
//               <option>Car Detailing</option>
//             </select>

//             <textarea
//               rows={6}
//               placeholder="Your Message"
//               className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-[#F28C28]"
//             />

//             <button
//               type="submit"
//               className="w-full rounded-full bg-[#F28C28] py-4 font-semibold text-white transition hover:bg-[#d97706]"
//             >
//               Send Message
//             </button>
//           </form>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <section className="bg-[#FFF4E6] py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-orange-100 bg-white p-8 shadow-xl lg:p-12"
        >
          <div className="text-center">
            <h2 className="text-4xl font-bold text-[#0F172A]">
              Send Us A Message
            </h2>

            <p className="mt-4 font-semibold text-slate-600">
              Fill out the form and we'll contact you shortly.
            </p>
          </div>

          <form className="mt-10 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="text"
                placeholder="First Name"
                className="w-full rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30"
              />

              <input
                type="text"
                placeholder="Last Name"
                className="w-full rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30"
              />
            </div>

            {/* Custom styled select with nice arrow */}
            <div className="relative">
              <select
                className="w-full appearance-none rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30 [&>option]:font-normal"
                defaultValue=""
              >
                <option value="" disabled className="text-slate-400">
                  Select Service
                </option>
                <option value="engine">Engine Repair</option>
                <option value="oil">Oil Change</option>
                <option value="brake">Brake Service</option>
                <option value="ac">AC Repair</option>
                <option value="detailing">Car Detailing</option>
              </select>

              {/* Custom arrow icon */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-5">
                <svg
                  className="h-5 w-5 text-[#F28C28] transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full rounded-2xl border border-slate-200 p-4 font-semibold text-slate-700 placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-[#F28C28] focus:ring-1 focus:ring-[#F28C28]/30"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-[#F28C28] py-4 font-bold text-white transition-all duration-300 hover:bg-[#e07a1a] hover:shadow-lg active:scale-[0.98]"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
