import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) return;

      setUser(user);

      // ✅ FETCH BOOKINGS
      const { data: bookingData } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", user.id);

      // ✅ FETCH FAVORITES
      const { data: favData } = await supabase
        .from("favorites")
        .select("*")
        .eq("user_id", user.id);

      setBookings(bookingData || []);
      setFavorites(favData || []);
    };

    fetchData();
  }, []);

  if (!user) {
    return <p className="text-center mt-10">Please login first</p>;
  }

  return (
    <div className="p-10 space-y-10">

      {/* USER INFO */}
      <div className="bg-white shadow p-6 rounded-xl">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500">{user.email}</p>
      </div>

      {/* BOOKINGS */}
      <div>
        <h2 className="text-xl font-bold mb-4">My Bookings</h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">No bookings yet</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {bookings.map((b, i) => (
              <div key={i} className="bg-white shadow p-4 rounded-xl">
                <h3 className="font-bold">{b.destination}</h3>
                <p className="text-sm text-gray-500">{b.country}</p>
                <p className="text-sm">👥 {b.number_of_people} people</p>
                <p className="text-sm">📅 {b.check_in_date} → {b.check_out_date}</p>
                <p className="text-green-600 font-bold mt-2">
                  ${b.total_price}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Status: {b.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAVORITES */}
      <div>
        <h2 className="text-xl font-bold mb-4">My Favorites ❤️</h2>

        {favorites.length === 0 ? (
          <p className="text-gray-500">No favorites yet</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {favorites.map((f, i) => (
              <div key={i} className="bg-white shadow p-4 rounded-xl">
                <h3 className="font-bold">{f.destination}</h3>
                <p className="text-sm text-gray-500">{f.country}</p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}