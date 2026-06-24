import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* LOGO */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Nex<span className="text-blue-500">Flow</span>
          </h2>

          <p className="text-gray-400 leading-7">
            Modern Next.js agency creating high-performance
            websites and scalable digital products.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/services">Services</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Services
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>SEO Optimization</li>
            <li>Branding</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>hello@nexflow.com</li>
            <li>+91 9876543210</li>
            <li>New Delhi, India</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
        © 2026 NexFlow. All rights reserved.
      </div>
    </footer>
  );
}

