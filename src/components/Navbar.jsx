import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-black/30 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
          ES Tour
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-yellow-400 transition cursor-pointer">Home</li>
          <li className="hover:text-yellow-400 transition cursor-pointer">Destinations</li>
          <li className="hover:text-yellow-400 transition cursor-pointer">Tours</li>
          <li className="hover:text-yellow-400 transition cursor-pointer">Contact</li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition">
            Login
          </button>
          <button className="px-4 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600 transition">
            Sign Up
          </button>
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden">
          {open ? (
            <X size={28} onClick={() => setOpen(false)} className="cursor-pointer" />
          ) : (
            <Menu size={28} onClick={() => setOpen(true)} className="cursor-pointer" />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/90 px-6 py-4 space-y-4 text-center">
          <p className="hover:text-yellow-400">Home</p>
          <p className="hover:text-yellow-400">Destinations</p>
          <p className="hover:text-yellow-400">Tours</p>
          <p className="hover:text-yellow-400">Contact</p>

          <button className="w-full border border-white py-2 rounded-lg">
            Login
          </button>
          <button className="w-full bg-yellow-500 py-2 rounded-lg">
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}