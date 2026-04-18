import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pt-24">

      {/* HERO */}
      <div className="h-[60vh] relative">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-5xl font-bold">About ES Tour</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto p-10 space-y-10">

        {/* INTRO */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-2">Who We Are</h2>
          <p className="text-gray-600">
            ES Tour is your gateway to discovering the world. We connect travelers
            with unforgettable destinations, seamless booking experiences, and
            personalized adventures.
          </p>
        </motion.div>

        {/* MISSION */}
        <div className="grid md:grid-cols-3 gap-6">

          {["Explore", "Experience", "Enjoy"].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-xl p-6 rounded-xl text-center"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="text-gray-500 mt-2">
                Travel made simple, exciting, and unforgettable.
              </p>
            </motion.div>
          ))}

        </div>

        {/* WHY US */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Why Choose Us?</h2>
          <ul className="space-y-2 text-gray-600">
            <li>✔ Trusted booking system</li>
            <li>✔ Affordable pricing</li>
            <li>✔ Hand-picked destinations</li>
            <li>✔ 24/7 support</li>
          </ul>
        </div>

      </div>
    </div>
  );
}