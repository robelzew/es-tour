import React from "react";

const destinations = [
  {
    name: "Lalibela",
    image: "https://images.unsplash.com/photo-1610474724186-d8a2b3e74b6b",
  },
  {
    name: "Simien Mountains",
    image: "https://images.unsplash.com/photo-1617813989515-fc21d4b0e28b",
  },
  {
    name: "Danakil Depression",
    image: "https://images.unsplash.com/photo-1603199069483-5a8ecb0b8e7f",
  },
  {
    name: "Lake Tana",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba",
  },
];

export default function Destinations() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Top Destinations
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {destinations.map((dest, idx) => (
            <div
              key={idx}
              className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transform transition"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4">
                <h3 className="text-white text-lg font-semibold">
                  {dest.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}