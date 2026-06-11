// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="absolute top-0 left-0 w-full z-50">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10">
//         <div className="flex items-center justify-between h-24">
//           {/* Logo */}
//           <Link href="/" className="flex flex-col">
//             {/* <span className="text-3xl font-extrabold tracking-tight text-[#0F172A]">
//               AutoCare
//             </span> */}

//             <h2 className="text-4xl font-bold">
//               <span className="text-[#0F172A]">Auto</span>
//               <span className="text-[#F28C28]">Care</span>
//             </h2>

//             <span className="text-sm text-[#0F172A] font-medium">
//               Premium Car Service
//             </span>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden lg:flex items-center gap-10">
//             <Link
//               href="/"
//               className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
//             >
//               Home
//             </Link>

//             <Link
//               href="/about"
//               className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
//             >
//               About
//             </Link>

//             <Link
//               href="/services"
//               className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
//             >
//               Services
//             </Link>

//             <Link
//               href="/pricing"
//               className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
//             >
//               Pricing
//             </Link>

//             <Link
//               href="/contact"
//               className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
//             >
//               Contact
//             </Link>
//           </div>

//           {/* Desktop Button */}
//           <div className="hidden lg:block">
//             <button className="rounded-full bg-[#F28C28] px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] hover:scale-105">
//               Book Now
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
//             {isOpen ? (
//               <X className="h-8 w-8 text-[#0F172A]" />
//             ) : (
//               <Menu className="h-8 w-8 text-[#0F172A]" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <div
//           className={`overflow-hidden transition-all duration-300 lg:hidden ${
//             isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="mt-4 rounded-3xl border border-[#F28C28]/20 bg-[#0F172A]/95 backdrop-blur-xl p-6 shadow-2xl">
//             <div className="flex flex-col items-center text-center gap-6">
//               <Link
//                 href="/"
//                 className="font-semibold text-white transition hover:text-[#F28C28]"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Home
//               </Link>

//               <Link
//                 href="/about"
//                 className="font-semibold text-white transition hover:text-[#F28C28]"
//                 onClick={() => setIsOpen(false)}
//               >
//                 About
//               </Link>

//               <Link
//                 href="/services"
//                 className="font-semibold text-white transition hover:text-[#F28C28]"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Services
//               </Link>

//               <Link
//                 href="/pricing"
//                 className="font-semibold text-white transition hover:text-[#F28C28]"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Pricing
//               </Link>

//               <Link
//                 href="/contact"
//                 className="font-semibold text-white transition hover:text-[#F28C28]"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Contact
//               </Link>

//               <button className="mt-2 w-full rounded-full bg-[#F28C28] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#d97706]">
//                 Book Now
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 border-b border-[#F28C28]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-1">
        <div className="flex items-center justify-between h-23">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <h2 className="text-4xl font-bold">
              <span className="text-[#0F172A]">Auto</span>
              <span className="text-[#F28C28]">Care</span>
            </h2>

            {/* <span className="text-sm text-[#0F172A] font-medium">
              Premium Car Service
            </span> */}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            <Link
              href="/"
              className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
            >
              About
            </Link>

            <Link
              href="/services"
              className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
            >
              Services
            </Link>

            <Link
              href="/pricing"
              className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
            >
              Pricing
            </Link>

            <Link
              href="/contact"
              className="font-semibold text-[#0F172A] transition hover:text-[#F28C28]"
            >
              Contact
            </Link>
          </div>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <Link href="/contact">
              <button className="rounded-full bg-[#F28C28] px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#d97706] hover:scale-105">
                Book Now
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
            {isOpen ? (
              <X className="h-8 w-8 text-[#0F172A]" />
            ) : (
              <Menu className="h-8 w-8 text-[#0F172A]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-4 rounded-3xl border border-[#F28C28]/20 bg-[#0F172A]/95 backdrop-blur-xl p-6 shadow-2xl">
            <div className="flex flex-col items-center text-center gap-6">
              <Link
                href="/"
                className="font-semibold text-white transition hover:text-[#F28C28]"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>

              <Link
                href="/about"
                className="font-semibold text-white transition hover:text-[#F28C28]"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>

              <Link
                href="/services"
                className="font-semibold text-white transition hover:text-[#F28C28]"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>

              <Link
                href="/pricing"
                className="font-semibold text-white transition hover:text-[#F28C28]"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </Link>

              <Link
                href="/contact"
                className="font-semibold text-white transition hover:text-[#F28C28]"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>

              <button className="mt-2 w-full rounded-full bg-[#F28C28] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#d97706]">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
