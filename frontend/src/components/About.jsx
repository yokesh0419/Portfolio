export default function About() {
  return (
    <section className="py-24 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-black mb-10">
          ABOUT ME
        </h2>

        <p className="text-xl text-gray-700 leading-relaxed">
          I'm Yokesh A, a BCA Graduate passionate about
          Full Stack Development and creating modern web
          applications. I enjoy building real-world
          projects and continuously improving my technical skills.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div>
            <h3 className="text-3xl font-bold mb-4">
              Education
            </h3>
            <p>BCA Graduate</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-4">
              Skills
            </h3>
            <ul className="space-y-2">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React.js</li>
              <li>Node.js</li>
              <li>MySQL</li>
              <li>Git & GitHub</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}