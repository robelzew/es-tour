import React from "react";

const tours = [
  {
    name: "Historic Lalibela Tour",
    duration: "3 Days",
    price: "$250",
    image: "https://images.unsplash.com/photo-1610474724186-d8a2b3e74b6b",
  },
  {
    name: "Simien Mountains Trek",
    duration: "5 Days",
    price: "$400",
    image: "https://images.unsplash.com/photo-1617813989515-fc21d4b0e28b",
  },
  {
    name: "Danakil Depression Adventure",
    duration: "4 Days",
    price: "$350",
    image: "https://images.unsplash.com/photo-1603199069483-5a8ecb0b8e7f",
  },
];

export default function Tours() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Tours</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {tours.map((tour, idx) => (
            <div
              key={idx}
              className="bg-gray-100 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105"
            >
              <img
                src={tour.image}
                alt={tour.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{tour.name}</h3>
                <p className="text-gray-600 mb-2">{tour.duration}</p>
                <p className="text-yellow-500 font-bold mb-4">{tour.price}</p>
                <button className="w-full py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}