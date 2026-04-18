import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Destinations from "@/components/Destinations"; 
import CountryBlog from "@/components/CountryBlog";

const countryData = {
  ethiopia: {
    title: "Ethiopia",
    desc: "Ancient history, stunning landscapes, and rich culture.",
    image: "/ethiopia.jpg",
  },
  france: {
    title: "France",
    desc: "Love cities, art, and iconic landmarks.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
  },
  japan: {
    title: "Japan",
    desc: "Tradition meets futuristic innovation.",
    image: "/japan.jpg",
  },
  uae: {
    title: "UAE",
    desc: "Luxury, skyscrapers, and desert adventures.",
    image: "/uae.jpg",
  },
  brazil: {
    title: "Brazil",
    desc: "Beaches, nature, and vibrant culture.",
    image: "/brazil.jpg",
  },
};

const blogs = {
  ethiopia: [
    {
      title: "Hidden Churches of Lalibela",
      img: "/ethiopia/et1.jpeg",
      text: "Explore ancient rock-hewn churches carved into mountains."
    },
    {
      title: "Danakil Desert Adventure",
      img: "/ethiopia/et2.jpeg",
      text: "A journey through one of the hottest places on Earth."
    }
  ],
  japan: [
    {
      title: "Tokyo Night Life",
      img: "/japan/j1.jpeg",
      text: "Neon lights, futuristic vibes, and endless streets."
    }
  ],
  france: [
    {
      title: "Romance in Paris",
      img: "/france/fr1.jpeg",
      text: "Experience cafés, art, and unforgettable romance."
    }
  ]
};

export default function Country() {
  const { name } = useParams();

  const [places, setPlaces] = useState([]);

  const country = countryData[name];

  // ✅ FETCH DATA
  useEffect(() => {
  const fetchDestinations = async () => {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .ilike("country", name);

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      console.error(error);
      return;
    }

    setPlaces(data || []);
  };

  fetchDestinations();
}, [name]);

  // ✅ AFTER hooks (correct order)
  if (!country) {
    return <div className="p-10 text-2xl">Country not found</div>;
  }

  return (
    <div>

      {/* 🌄 HERO */}
      <div className="h-[70vh] relative">
        <img
          src={country.image}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-5xl font-bold">
            {country.title}
          </h1>
        </div>
      </div>

      {/* 🧭 CONTENT */}
      <div className="p-10 space-y-10">

        {/* Description */}
        <p className="text-lg text-muted-foreground max-w-2xl">
          {country.desc}
        </p>

        {/* ✅ DESTINATIONS */}
        <Destinations places={places} />

        {/* ✅ BLOG (SAFE) */}
        <div>
          <CountryBlog posts={blogs[name] || []} />
        </div>

      </div>
    </div>
  );
}