import Hero from "../components/hero";

export default function Contact() {
  return (
    <>
    <Hero img="https://images.unsplash.com/photo-1551434678-e076c223a692"/>
    <section className="bg-black text-white min-h-screen py-24">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-10">

        {/* LEFT */}
        <div>
          <p className="text-blue-500 font-semibold mb-4">
            CONTACT US
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-8">
            Let’s Build Something Amazing Together
          </h1>

          <p className="text-gray-400 leading-8 mb-10">
            Have a project idea or want to grow your business?
            Contact us and let’s create modern digital experiences.
          </p>

          <div className="space-y-5 text-gray-300">
            <p>📧 hello@nexflow.com</p>
            <p>📞 +91 9876543210</p>
            <p>📍 New Delhi, India</p>
          </div>
        </div>

        {/* FORM */}
        <div className="bg-zinc-900 p-10 rounded-3xl border border-gray-800">

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
            />

            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500"
            ></textarea>

            <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl font-semibold text-lg">
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
     </>
  );
}

