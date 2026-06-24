import Hero from "../components/hero";

export default function Services( props :any) {
  return (
    <>
     <Hero img="https://images.unsplash.com/photo-1551434678-e076c223a692" />
    <section className="bg-gray-100 min-h-screen py-24">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* HEADING */}
        <div className="text-center mb-20">
          <p className="text-blue-600 font-semibold mb-4">
            OUR SERVICES
          </p>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Solutions We Provide
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto">
            We create modern, scalable, and high-performance
            digital products for startups and businesses.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* CARD */}
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-3 transition">
            <div className="text-6xl mb-6">🚀</div>

            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Web Development
            </h2>

            <p className="text-gray-600 leading-7">
              Modern and scalable web applications built
              with Next.js and React.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-3 transition">
            <div className="text-6xl mb-6">🎨</div>

            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              UI/UX Design
            </h2>

            <p className="text-gray-600 leading-7">
              Beautiful interfaces designed for better
              user experiences and engagement.
            </p>
          </div>

          {/* CARD */}
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-3 transition">
            <div className="text-6xl mb-6">⚡</div>

            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Performance Optimization
            </h2>

            <p className="text-gray-600 leading-7">
              Fast-loading websites optimized for SEO,
              speed, and conversions.
            </p>
          </div>

        </div>
      </div>
    </section>
     </>
  );
}
