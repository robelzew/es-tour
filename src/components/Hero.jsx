import { motion as Motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="h-screen relative flex items-center justify-center text-white">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1526779259212-939e64788e3c"
          alt="Ethiopia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Explore Ethiopia
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-6 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Discover ancient history, breathtaking landscapes, and unforgettable adventures with ES Tour
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-8 px-8 py-3 bg-yellow-500 rounded-xl text-lg font-semibold hover:bg-yellow-600 transition"
        >
          Start Your Journey
        </motion.button>

      </div>
    </div>
  );
}