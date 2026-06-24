export default function Hero(props: any){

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
                  src={props.img}
                  alt="Hero"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
    )
}