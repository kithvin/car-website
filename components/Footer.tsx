// import Link from "next/link";
// import { Phone, Mail, MapPin } from "lucide-react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaXTwitter,
//   FaLinkedinIn,
// } from "react-icons/fa6";

// export default function Footer() {
//   return (
//     <footer className="bg-[#0F172A] text-white">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
//         <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
//           {/* Company */}
//           <div>
//             <h2 className="text-3xl font-bold">AutoCare</h2>

//             <p className="mt-4 text-slate-400 leading-relaxed">
//               Professional car repair, maintenance, diagnostics and detailing
//               services. Keeping your vehicle safe, reliable and road-ready.
//             </p>

//             <div className="mt-6 flex items-center gap-4">
//               <a
//                 href="#"
//                 className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] transition hover:bg-[#F28C28]"
//               >
//                 <FaFacebookF size={16} />
//               </a>

//               <a
//                 href="#"
//                 className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] transition hover:bg-[#F28C28]"
//               >
//                 <FaInstagram size={16} />
//               </a>

//               <a
//                 href="#"
//                 className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] transition hover:bg-[#F28C28]"
//               >
//                 <FaXTwitter size={16} />
//               </a>

//               <a
//                 href="#"
//                 className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E293B] transition hover:bg-[#F28C28]"
//               >
//                 <FaLinkedinIn size={16} />
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="mb-5 text-xl font-semibold">Quick Links</h3>

//             <ul className="space-y-3 text-slate-400">
//               <li>
//                 <Link href="/" className="transition hover:text-[#F28C28]">
//                   Home
//                 </Link>
//               </li>

//               <li>
//                 <Link href="/about" className="transition hover:text-[#F28C28]">
//                   About Us
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   href="/services"
//                   className="transition hover:text-[#F28C28]"
//                 >
//                   Services
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   href="/booking"
//                   className="transition hover:text-[#F28C28]"
//                 >
//                   Booking
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   href="/contact"
//                   className="transition hover:text-[#F28C28]"
//                 >
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h3 className="mb-5 text-xl font-semibold">Our Services</h3>

//             <ul className="space-y-3 text-slate-400">
//               <li>Engine Repair</li>
//               <li>Oil Change</li>
//               <li>Brake Service</li>
//               <li>Battery Replacement</li>
//               <li>Car Detailing</li>
//               <li>AC Repair</li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h3 className="mb-5 text-xl font-semibold">Contact Us</h3>

//             <div className="space-y-5 text-slate-400">
//               <div className="flex gap-3">
//                 <Phone className="mt-1 h-5 w-5 text-[#F28C28]" />
//                 <span>+94 77 123 4567</span>
//               </div>

//               <div className="flex gap-3">
//                 <Mail className="mt-1 h-5 w-5 text-[#F28C28]" />
//                 <span>info@autocare.lk</span>
//               </div>

//               <div className="flex gap-3">
//                 <MapPin className="mt-1 h-5 w-5 text-[#F28C28]" />
//                 <span>Colombo, Sri Lanka</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Area */}
//         <div className="mt-12 border-t border-[#1E293B] pt-6">
//           <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
//             <p className="text-sm text-slate-500">
//               © 2026 AutoCare. All Rights Reserved.
//             </p>

//             <div className="flex gap-6 text-sm text-slate-500">
//               <a href="#" className="transition hover:text-[#F28C28]">
//                 Privacy Policy
//               </a>

//               <a href="#" className="transition hover:text-[#F28C28]">
//                 Terms of Service
//               </a>

//               <a href="#" className="transition hover:text-[#F28C28]">
//                 Cookies
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// "use client";

// import Link from "next/link";
// import { Phone, Mail, MapPin } from "lucide-react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaXTwitter,
//   FaLinkedinIn,
// } from "react-icons/fa6";

// export default function Footer() {
//   return (
//     <footer className="bg-[#0F172A] text-white">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
//         {/* Logo + Description */}
//         <div className="text-center">
//           <h2 className="text-4xl font-bold">
//             Auto<span className="text-[#F28C28]">Care</span>
//           </h2>

//           <p className="mx-auto font-semibold mt-6 max-w-2xl text-lg leading-8 text-slate-400">
//             Professional car repair, maintenance, diagnostics and detailing
//             services. Keeping your vehicle safe, reliable and road ready.
//           </p>
//         </div>

//         {/* Links Section */}
//         <div className="mt-16 grid grid-cols-2 gap-12 text-center">
//           <div>
//             <h3 className="mb-6 text-2xl font-semibold text-white">
//               Quick Links
//             </h3>

//             <div className="flex flex-col gap-4 text-slate-400 font-semibold">
//               <Link href="/" className="hover:text-[#F28C28]">
//                 Home
//               </Link>

//               <Link href="/about" className="hover:text-[#F28C28]">
//                 About Us
//               </Link>

//               <Link href="/services" className="hover:text-[#F28C28]">
//                 Services
//               </Link>

//               <Link href="/booking" className="hover:text-[#F28C28]">
//                 Booking
//               </Link>

//               <Link href="/contact" className="hover:text-[#F28C28]">
//                 Contact
//               </Link>
//             </div>
//           </div>

//           <div>
//             <h3 className="mb-6 text-2xl font-semibold text-white">Services</h3>

//             <div className="flex flex-col gap-4 text-slate-400 font-semibold">
//               <p>Engine Repair</p>
//               <p>Oil Change</p>
//               <p>Brake Service</p>
//               <p>Battery Replacement</p>
//               <p>Car Detailing</p>
//             </div>
//           </div>
//         </div>

//         {/* Contact */}
//         <div className="mt-16 text-center">
//           <h3 className="mb-6 text-2xl font-semibold">Contact Us</h3>

//           <div className="space-y-4 text-slate-400">
//             <div className="flex justify-center gap-3 font-semibold">
//               <Phone className="h-5 w-5 text-[#F28C28]" />
//               <span>+94 77 123 4567</span>
//             </div>

//             <div className="flex justify-center gap-3 font-semibold">
//               <Mail className="h-5 w-5 text-[#F28C28]" />
//               <span>info@autocare.lk</span>
//             </div>

//             <div className="flex justify-center gap-3 font-semibold">
//               <MapPin className="h-5 w-5 text-[#F28C28]" />
//               <span>Colombo, Sri Lanka</span>
//             </div>
//           </div>
//         </div>

//         {/* Social */}
//         <div className="mt-16 text-center">
//           <h3 className="mb-4 text-2xl font-semibold">Connect With Us</h3>

//           <p className="mx-auto max-w-md text-slate-400 font-semibold">
//             Follow AutoCare on social media and stay updated.
//           </p>

//           <div className="mt-8 flex justify-center gap-5">
//             <a
//               href="#"
//               className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
//             >
//               <FaFacebookF />
//             </a>

//             <a
//               href="#"
//               className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
//             >
//               <FaInstagram />
//             </a>

//             <a
//               href="#"
//               className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
//             >
//               <FaXTwitter />
//             </a>

//             <a
//               href="#"
//               className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
//             >
//               <FaLinkedinIn />
//             </a>
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="mt-16 border-t border-[#1E293B] pt-8 text-center">
//           <p className="text-slate-500 font-semibold">
//             © {new Date().getFullYear()} AutoCare. All Rights Reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#071338] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        {/* ================= MOBILE VIEW ================= */}
        <div className="block lg:hidden">
          {/* Logo */}
          <div className="text-center">
            <h2 className="text-4xl font-semibold">
              Auto<span className="text-[#F28C28]">Care</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400 font-semibold">
              Professional car repair, maintenance, diagnostics and detailing
              services. Keeping your vehicle safe, reliable and road ready.
            </p>
          </div>

          {/* Links */}
          <div className="mt-16 grid grid-cols-2 gap-12 text-center">
            <div>
              <h3 className="mb-6 text-2xl font-semibold text-white">
                Quick Links
              </h3>

              <div className="flex flex-col gap-4 text-slate-400 font-semibold">
                <Link href="/" className="hover:text-[#F28C28] transition">
                  Home
                </Link>

                <Link href="/about" className="hover:text-[#F28C28] transition">
                  About Us
                </Link>

                <Link
                  href="/services"
                  className="hover:text-[#F28C28] transition"
                >
                  Services
                </Link>

                <Link
                  href="/booking"
                  className="hover:text-[#F28C28] transition"
                >
                  Booking
                </Link>

                <Link
                  href="/contact"
                  className="hover:text-[#F28C28] transition"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-2xl font-semibold text-white">
                Services
              </h3>

              <div className="flex flex-col gap-4 text-slate-400 font-semibold">
                <p>Engine Repair</p>
                <p>Oil Change</p>
                <p>Brake Service</p>
                <p>Battery Replacement</p>
                <p>Car Detailing</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-16 text-center">
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Contact Us
            </h3>

            <div className="space-y-5 text-slate-400">
              <div className="flex justify-center gap-3 font-semibold">
                <Phone className="h-5 w-5 text-[#F28C28]" />
                <span>+94 77 123 4567</span>
              </div>

              <div className="flex justify-center gap-3 font-semibold">
                <Mail className="h-5 w-5 text-[#F28C28]" />
                <span>info@autocare.lk</span>
              </div>

              <div className="flex justify-center gap-3 font-semibold">
                <MapPin className="h-5 w-5 text-[#F28C28]" />
                <span>Colombo, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="mt-16 text-center">
            <h3 className="mb-4 text-2xl font-semibold text-white">
              Connect With Us
            </h3>

            <p className="mx-auto max-w-md text-slate-400 font-semibold">
              Follow AutoCare on social media and stay updated.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F28C28]/20 bg-[#111827] transition hover:bg-[#F28C28]"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div className="mt-16 border-t border-[#1E293B] pt-8 text-center">
            <p className="text-slate-500 font-semibold text-sm">
              © {new Date().getFullYear()} AutoCare. All Rights Reserved.
            </p>
          </div>
        </div>

        {/* ================= DESKTOP VIEW ================= */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-10">
            {/* Logo Section */}
            <div>
              <h2 className="text-4xl font-semibold">
                Auto<span className="text-[#F28C28]">Care</span>
              </h2>

              <p className="mt-6 max-w-xs text-base leading-9 text-slate-400 font-semibold">
                Professional car repair, maintenance, diagnostics and detailing
                services. Keeping your vehicle safe, reliable and road-ready.
              </p>

              <div className="flex gap-4 mt-10">
                <a
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2A4A] transition hover:bg-[#F28C28]"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2A4A] transition hover:bg-[#F28C28]"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2A4A] transition hover:bg-[#F28C28]"
                >
                  <FaXTwitter />
                </a>

                <a
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2A4A] transition hover:bg-[#F28C28]"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-white">
                Quick Links
              </h3>

              <div className="flex flex-col gap-5 text-base text-slate-400 font-semibold">
                <Link href="/" className="hover:text-[#F28C28] transition">
                  Home
                </Link>

                <Link href="/about" className="hover:text-[#F28C28] transition">
                  About Us
                </Link>

                <Link
                  href="/services"
                  className="hover:text-[#F28C28] transition"
                >
                  Services
                </Link>

                <Link
                  href="/booking"
                  className="hover:text-[#F28C28] transition"
                >
                  Pricing
                </Link>

                <Link
                  href="/contact"
                  className="hover:text-[#F28C28] transition"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-white">
                Our Services
              </h3>

              <div className="flex flex-col gap-5 text-base text-slate-400 font-semibold">
                <p>Engine Repair</p>
                <p>Oil Change</p>
                <p>Brake Service</p>
                <p>Battery Replacement</p>
                <p>Car Detailing</p>
                <p>AC Repair</p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-white">
                Contact Us
              </h3>

              <div className="space-y-7 text-base text-slate-400 font-semibold">
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-[#F28C28]" />
                  <span>+94 77 123 4567</span>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-[#F28C28]" />
                  <span>info@autocare.lk</span>
                </div>

                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-[#F28C28]" />
                  <span>Colombo, Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="mt-16 border-t border-[#1E293B] pt-8 text-center">
            <p className="text-sm text-slate-500 font-semibold">
              © {new Date().getFullYear()} AutoCare. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
