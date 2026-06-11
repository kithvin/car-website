const team = [
  {
    name: "John Silva",
    role: "Senior Mechanic",
    image: "/team/mechanic-1.jpg",
  },
  {
    name: "Kasun Perera",
    role: "Service Advisor",
    image: "/team/mechanic-2.jpg",
  },
  {
    name: "Nadeesha Fernando",
    role: "Diagnostic Specialist",
    image: "/team/mechanic-3.jpg",
  },
  {
    name: "Michael Rodrigo",
    role: "Workshop Manager",
    image: "/team/mechanic-4.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#FFF4E6] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center">
          <span className="text-[#F28C28] font-semibold">
            OUR TEAM
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0F172A]">
            Meet Our Experts
          </h2>

          <p className="mt-4 text-slate-600 font-semibold">
            Experienced professionals dedicated to delivering exceptional
            automotive service and customer satisfaction.
          </p>
        </div>

        {/* Team Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-3xl bg-white p-10 shadow-xl text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Team Image */}
              <img
                src={member.image}
                alt={member.name}
                className="mx-auto h-32 w-32 rounded-full object-cover border-4 border-[#F28C28]/20"
              />

              {/* Name */}
              <h3 className="mt-6 text-xl font-bold text-[#0F172A]">
                {member.name}
              </h3>

              {/* Role */}
              <p className="mt-3 text-[#F28C28] font-semibold">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}