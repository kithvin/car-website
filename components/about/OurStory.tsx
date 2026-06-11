// export default function OurStory() {
//   return (
//     <section className="bg-[#FFF4E6] py-24">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10">
//         <div className="grid gap-16 lg:grid-cols-2 items-center">
//           {/* Left Content */}
//           <div>
//             <span className="text-[#F28C28] font-semibold">OUR STORY</span>

//             <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
//               A Passion For Automotive Excellence
//             </h2>

//             <p className="mt-6 leading-8 text-slate-600 font-semibold">
//               Founded with a commitment to quality and customer satisfaction,
//               AutoCare has grown into a trusted destination for vehicle owners
//               seeking professional repairs, maintenance, and detailing services.
//             </p>

//             <p className="mt-4 leading-8 text-slate-600 font-semibold">
//               Our experienced technicians combine advanced technology with years
//               of expertise to ensure every vehicle receives exceptional care and
//               attention.
//             </p>
//           </div>

//           {/* Right Video */}
//           <div className="relative">
//             <video
//               autoPlay
//               muted
//               loop
//               playsInline
//               controls={false}
//               className="w-full h-[600px] rounded-[30px] object-cover"
//             >
//               <source src="/videos/car-video1.mp4" type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function OurStory() {
  return (
    <section className="bg-[#FFF4E6] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid gap-10 lg:gap-16 lg:grid-cols-2 items-center">
          {/* Left Content */}
          <div>
            <span className="text-[#F28C28] font-semibold block text-center md:text-left md:inline">
              OUR STORY
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] text-center sm:text-left">
              A Passion For Automotive Excellence
            </h2>

            <p className="mt-6 leading-8 text-slate-600 font-semibold text-center sm:text-left">
              Founded with a commitment to quality and customer satisfaction,
              AutoCare has grown into a trusted destination for vehicle owners
              seeking professional repairs, maintenance, and detailing services.
            </p>

            <p className="mt-4 leading-8 text-slate-600 font-semibold text-center sm:text-left">
              Our experienced technicians combine advanced technology with years
              of expertise to ensure every vehicle receives exceptional care and
              attention.
            </p>
          </div>

          {/* Right Video */}
          <div className="relative">
            <video
              autoPlay
              muted
              loop
              playsInline
              controls={false}
              className="w-full h-[450px] sm:h-[350px] lg:h-[600px] rounded-[30px] object-cover"
            >
              <source src="/videos/car-video1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
