export default function Navbar() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
        <div className="text-2xl font-bold text-white">
          Crypto<span className="text-blue-500">X</span>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <li className="cursor-pointer hover:text-white transition">Home</li>
          <li className="cursor-pointer hover:text-white transition">Investments</li>
          <li className="cursor-pointer hover:text-white transition">Markets</li>
          <li className="cursor-pointer hover:text-white transition">About</li>
          <li className="cursor-pointer hover:text-white transition">Contact</li>
        </ul>

        <div className="flex items-center gap-3">
          <button className="text-gray-300 hover:text-white transition">
            Sign In
          </button>

          <button className="rounded-xl bg-blue-600 px-5 py-2 text-white font-semibold hover:bg-blue-500 transition">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}