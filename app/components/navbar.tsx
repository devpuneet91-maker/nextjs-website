import Link from "next/link";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800"> <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between"> {/* LOGO */} <div> <h1 className="text-3xl font-bold text-white"> Nex<span className="text-blue-500">Flow</span> </h1> </div> {/* MENU */} <nav className="hidden md:flex items-center gap-8 text-white font-medium"> <Link href="/" className="hover:text-blue-400 transition"> Home </Link> <Link href="/about" className="hover:text-blue-400 transition"> About </Link> <Link href="/services" className="hover:text-blue-400 transition"> Services </Link> <Link href="/contact" className="hover:text-blue-400 transition"> Contact </Link> </nav> {/* BUTTON */} <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-xl font-semibold"> Get Started </button> </div> </header>
    );
}