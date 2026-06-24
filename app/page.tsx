export default function Home() {
  return (
    <>
    {/* HERO SECTION */}
      <section className="bg-black text-white min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <p className="text-blue-400 font-semibold mb-4">
              Modern Digital Agency
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Build Stunning <span className="text-blue-500">Next.js</span> Websites
            </h1>

            <p className="text-gray-400 text-lg mb-8">
              Create fast, modern, and scalable websites using
              Next.js and Tailwind CSS with beautiful UI design.
            </p>

            <div className="flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold">
                Get Started
              </button>

              <button className="border border-gray-600 hover:border-white transition px-6 py-3 rounded-xl font-semibold">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-1">
              <div className="bg-zinc-900 rounded-3xl p-10">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                  alt="Hero"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692"
              alt="About"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <p className="text-blue-600 font-semibold mb-3">
              ABOUT US
            </p>

            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              We Create Modern Digital Experiences
            </h2>

            <p className="text-gray-600 mb-6 leading-8">
              We help startups and businesses create visually
              stunning websites and scalable web applications
              using modern technologies like Next.js, React,
              and Tailwind CSS.
            </p>

            <button   className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition">
              <a href="/about">Read More</a>
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold mb-3">
              SERVICES
            </p>

            <h2 className="text-5xl font-bold text-gray-900">
              What We Offer
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* CARD 1 */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">🚀</div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Web Development
              </h3>

              <p className="text-gray-600 leading-7">
                High-performance websites built with Next.js
                and modern frontend technologies.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">🎨</div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                UI/UX Design
              </h3>

              <p className="text-gray-600 leading-7">
                Beautiful and user-friendly designs focused
                on modern user experiences.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-5xl mb-5">⚡</div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Performance Optimization
              </h3>

              <p className="text-gray-600 leading-7">
                Speed optimization and SEO improvements for
                better rankings and conversions.
              </p>
            </div>

          </div>
        </div>
      </section>

      
    </>
  );
}
