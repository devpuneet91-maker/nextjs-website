import Hero from "@/app/components/hero";

export default function About() {
  return (
    <>
    <Hero img="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"/>
    <section className="bg-black text-white min-h-screen py-24">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-10">

        {/* IMAGE */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="About"
            className="rounded-3xl shadow-2xl"
          />
        </div>

        {/* CONTENT */}
        <div>
          <p className="text-blue-500 font-semibold mb-4">
            ABOUT US
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-8">
            We Build Modern & Creative Digital Products
          </h1>

          <p className="text-gray-400 leading-8 mb-6">
            We specialize in building beautiful websites,
            scalable web applications, and modern digital
            experiences using Next.js, React, and Tailwind CSS.
          </p>

          <p className="text-gray-400 leading-8 mb-10">
            Our mission is to help startups and businesses
            grow online with fast, responsive, and eye-catching
            designs that convert visitors into customers.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-2xl font-semibold">
            Learn More
          </button>
        </div>
      </div>
    </section>
      </>
  );
}

