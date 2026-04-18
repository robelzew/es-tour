import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function loadBookings() {
      const { data: { user } } = await supabase.auth.getUser();

      const { data } = await supabase
        .from("bookings")
        .select("*")
        .eq("user_id", user.id);

      setBookings(data);
    }

    loadBookings();
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">My Bookings</h2>

      {bookings.map((b) => (
        <div key={b.id} className="p-4 border rounded-lg mb-4">
          <p><b>Destination:</b> {b.destination}</p>
          <p><b>Date:</b> {b.check_in_date}</p>
          <p><b>People:</b> {b.number_of_people}</p>
          <p><b>Total:</b> ${b.total_price}</p>
          <p><b>Status:</b> {b.status}</p>
        </div>
      ))}
    </div>
  );
}