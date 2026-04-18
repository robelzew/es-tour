import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function Destinations({ places = [] }) {
  const navigate = useNavigate();
const { name: country } = useParams();
  const [favorites, setFavorites] = useState([]);

useEffect(() => {
  const fetchFavorites = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("favorites")
      .select("destination");

    if (data) {
      setFavorites(data.map((f) => f.destination));
    }
  };

  fetchFavorites();
}, []);

const handleFavorite = async (place) => {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    alert("Login first");
    return;
  }

  const isSaved = favorites.includes(place.name);

  if (isSaved) {
    
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("destination", place.name)
      .eq("user_id", user.id);

    if (!error) {
      setFavorites(favorites.filter((f) => f !== place.name));
    }

  } else {
    // ✅ ADD
    const { error } = await supabase.from("favorites").insert({
      user_id: user.id,
      destination: place.name,
      country: country,
    });

    if (!error) {
      setFavorites([...favorites, place.name]);
    }
  }
};

  if (!places || places.length === 0) {
   return (
      <div className="text-center text-gray-500">
        No destinations available.
      </div>
    );
  };
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Top Destinations</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {places.map((place) => (
          <motion.div
            key={place.id} // ✅ use DB id
            whileHover={{ scale: 1.03 }}
            className="rounded-xl overflow-hidden shadow-lg bg-white"
          >
            <div className="relative">
  <img
    src={place.image}
    alt={place.name}
    className="w-full h-48 object-cover"
  />

  {/* ❤️ FAVORITE BUTTON */}
  <button
  onClick={() => handleFavorite(place)}
  className={`absolute top-3 right-3 p-2 rounded-full shadow transition ${
    favorites.includes(place.name)
      ? "bg-red-500 text-white"
      : "bg-white/80"
  }`}
>
  {favorites.includes(place.name) ? "❤️" : "🤍"}
</button>
</div>

            <div className="p-4 space-y-2">
              <h3 className="text-lg font-semibold">{place.name}</h3>

              <p className="text-yellow-500">
                ⭐ {place.rating}
              </p>

              <p className="text-green-600 font-bold">
                ${place.price}
              </p>

              <button
                onClick={() =>
                  navigate(`/booking/${place.country}/${place.name}`, {
                    state: { place },
                  })
                }
                className="mt-3 w-full bg-black text-white py-2 rounded-lg"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      {places.map((place, index) => (
  <div key={index}>
    
    {/* other stuff */}

  </div>
))}
  ;  
    </div>
  );
}