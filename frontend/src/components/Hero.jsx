export default function Hero() {
  return (
    <section className="min-h-screen bg-[#f5f5f5] flex items-center justify-center px-8">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <p className="text-green-600 font-semibold text-xl mb-2">
            Creative Developer
          </p>

          <h1 className="text-7xl md:text-9xl font-black leading-none text-gray-900">
            PORT
            <br />
            FOLIO
          </h1>

          <div className="mt-6">
            <h2 className="text-3xl font-bold">
              Yokesh A
            </h2>

            <p className="text-lg text-gray-600 mt-2">
              BCA Graduate | Full Stack Developer
            </p>

            <p className="mt-4 text-gray-500 max-w-md">
              Building modern web applications and solving
              real-world problems through technology.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-green-600 text-white px-6 py-3 rounded-full">
                View Projects
              </button>

              <button className="border-2 border-black px-6 py-3 rounded-full">
                Contact Me
              </button>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative flex justify-center">
          <div className="absolute w-80 h-80 bg-green-500 rounded-[40px] right-8 bottom-0"></div>

          <img
            src="/yokesh.png"
            alt="Yokesh"
            className="relative z-10 h-[550px] object-contain grayscale"
          />
        </div>

      </div>
    </section>
  );
}