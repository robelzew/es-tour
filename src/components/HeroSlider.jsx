import { useEffect, useState } from "react";
import { motion , AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const countries = [
  {
    name: "Ethiopia",
    type: "images",
    images: ["/ethiopia/et1.jpeg", "/ethiopia/et2.jpeg", "/ethiopia/et3.jpeg"],
    desc: "Ancient history and breathtaking landscapes",
  },
  {
    name: "France",
    type: "video",
    video: "/videos/france.mp4",
    desc: "Romantic cities and iconic landmarks",
  },
  {
    name: "Japan",
    type: "video",
    video: "/videos/japan.mp4",
    desc: "Tradition meets future",
  },
  {
    name: "UAE",
    type: "video",
    video: "/videos/uae.mp4",
    desc: "Luxury and modern wonders",
  },
  {
    name: "Brazil",
    type: "video",
    video: "/videos/brazil.mp4",
    desc: "Nature, beaches, and vibrant culture",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0); // ✅ ONLY ONCE
  const navigate = useNavigate();

  const current = countries[index];
  // 🔁 Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % countries.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
  if (current.type === "images") {
    const imgInterval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % current.images.length);
    }, 2000);

    return () => clearInterval(imgInterval);
  }
}, [current]);

  return (
    <div className="h-screen relative overflow-hidden">

      {/* Background */}
      <AnimatePresence mode="sync">
  {current.type === "video" ? (
    <motion.video
      key={current.video}
      src={current.video}
      autoPlay
      muted
      loop
      className="absolute w-full h-full object-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
  ) : (
    <motion.img
  key={current.images?.[imageIndex] || current.video}
  src={current.type === "images" ? current.images[imageIndex] : current.video}
  className="absolute w-full h-full object-cover"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.8 }}
/>
  )}
</AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">

        <motion.h1
          key={current.name}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          {current.name}
        </motion.h1>

        <motion.p
          key={current.desc}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-lg"
        >
          {current.desc}
        </motion.p>

        <Button
  className="mt-6"
  onClick={() => navigate(`/country/${current.name.toLowerCase()}`)}
>
  Explore {current.name}
</Button>
      </div>

      {/* 🌍 Country selector (IMPORTANT) */}
      <div className="absolute bottom-10 w-full flex justify-center gap-4">
        {countries.map((c, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`px-4 py-2 rounded-full text-sm transition ${
              i === index
                ? "bg-white text-black"
                : "bg-white/20 text-white"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

    </div>
  );
}