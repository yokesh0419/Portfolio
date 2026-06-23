const projects = [
  {
    title: "CrisisGuardian",
    desc: "Emergency SOS application with location sharing and safety features.",
  },
  {
    title: "Payroll Management System",
    desc: "Internship project for employee and salary management.",
  },
  {
    title: "Job Seeker Portal",
    desc: "Platform connecting job seekers and employers.",
  },
  {
    title: "Best Friend",
    desc: "Personal project focused on user interaction and communication.",
  },
];

export default function Projects() {
  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-black mb-16">
          PROJECTS
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-[30px] hover:scale-105 transition duration-300"
            >
              <h3 className="text-3xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-600">
                {project.desc}
              </p>

              <button className="mt-6 bg-green-500 text-white px-5 py-2 rounded-full">
                View Project
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}