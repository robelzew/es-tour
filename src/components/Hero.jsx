import { motion as Motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <div className="h-screen relative flex items-center justify-center overflow-hidden">

      {/* 🌄 Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1526779259212-939e64788e3c"
          alt="Ethiopia"
          className="w-full h-full object-cover scale-105"
        />

        {/* 🔥 Dark gradient overlay (better than plain black) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
      </div>

      {/* ✨ Content */}
      <div className="relative text-center px-6 max-w-3xl">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight"
        >
          Explore Ethiopia
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-gray-200"
        >
          Discover ancient history, breathtaking landscapes, and unforgettable adventures with ES Tour
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg">
            Start Your Journey
          </Button>

          <Button variant="outline" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
            Watch Video
          </Button>
        </motion.div>

      </div>

      {/* 🔽 Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white text-sm"
      >
        ↓ Scroll
      </motion.div>
    </div>
  );
}