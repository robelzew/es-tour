import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BookingPage() {
  const { country } = useParams();
  const location = useLocation();
  const place = location.state?.place;

  
  // FORM STATE
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [people, setPeople] = useState(1);
  const [paymentStep, setPaymentStep] = useState("form"); 

  const basePrice = place.price;
  const totalPrice = basePrice * people;
if (!place) {
  return <p className="text-center mt-10">No data found ❌</p>;
}
  // PHONE VALIDATION
  const isValidEthiopianPhone = (phone) => {
    return /^(09\d{8}|07\d{8})$/.test(phone);
  };

  // DATE VALIDATION
  const isValidDates = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);

    if (isNaN(inDate) || isNaN(outDate)) return false;

    return inDate >= today && outDate > inDate;
  };

  // BOOKING
  const handleBooking = async () => {
    const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    alert("Please login first");
    return;
  }

    if (!fullName || !phone || !checkIn || !checkOut) {
      alert("Please fill all fields");
      return;
    }

    if (!isValidEthiopianPhone(phone)) {
      alert("Invalid Ethiopian phone number");
      return;
    }

    if (!isValidDates(checkIn, checkOut)) {
      alert("Invalid dates");
      return;
    }

      const { error } = await supabase.from("bookings").insert({
    user_id: user.id,
    full_name: fullName,
    phone,
    destination: place.name,
    country,
    check_in_date: checkIn,
    check_out_date: checkOut,
    number_of_people: people,
    total_price: totalPrice,
    status: "confirmed",
    payment_status: "paid", 
  });

  if (error) {
    console.error(error);
    alert("Booking failed");
  }
};
 
 const handlePayment = () => {
  setPaymentStep("method");
};
 
  const simulatePayment = (method) => {
  setPaymentStep("processing");

  setTimeout(async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      alert("User not logged in");
      setPaymentStep("form");
      return;
    }

 //  INSERT PAYMENT
    const { error } = await supabase.from("payments").insert({
      user_id: user.id,
      destination: place.name,
      country: country,
      amount: Number(totalPrice),
      method: method,
      status: "paid",
    });

if (error) {
  console.error("FULL ERROR:", error);
  alert(error.message);
  setPaymentStep("form");
  return;
}

      await handleBooking();

    setPaymentStep("success");
  }, 2000);
};

  return (
    <div className="p-10 grid md:grid-cols-3 gap-10">

      {/* LEFT */}
      <div className="md:col-span-2 space-y-6">

  {/* IMAGE */}
  <div className="rounded-xl overflow-hidden shadow-lg">
    <img
      src={place.image}
      alt={place.name}
      className="w-full h-[400px] object-cover"
    />
  </div>

  {/* TITLE */}
  <div>
    <h1 className="text-3xl font-bold">{place.name}</h1>
    <p className="text-gray-500">{country}</p>

    <div className="flex gap-4 mt-2">
      <span className="text-yellow-500">⭐ {place.rating}</span>
      <span className="bg-gray-200 px-2 py-1 rounded text-sm">
        ⏱ {place.duration}
      </span>
      <span className="text-green-600 font-bold">
        ${place.price} / person
      </span>
    </div>
  </div>

  {/* DESCRIPTION */}
  <div className="bg-white p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg mb-2">About this trip</h2>
    <p className="text-gray-600">{place.desc}</p>
  </div>

  {/* HIGHLIGHTS */}
  <div className="bg-white p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg mb-3">Highlights</h2>
    <ul className="space-y-2 text-gray-600">
      {place.highlights?.map((item, i) => (
        <li key={i}>✔ {item}</li>
      ))}
    </ul>
  </div>

  {/* SERVICES */}
  <div className="bg-white p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg mb-3">What's included</h2>
    <div className="grid grid-cols-2 gap-2 text-gray-600">
      {place.services?.map((item, i) => (
        <p key={i}>✔ {item}</p>
      ))}
    </div>
  </div>

</div>

      {/* RIGHT */}
      <div className="bg-white shadow-2xl p-6 rounded-2xl space-y-4 sticky top-10">

  <h2 className="text-xl font-bold">Book This Trip</h2>

  <input
    type="text"
    placeholder="Full Name"
    value={fullName}
    onChange={(e) => setFullName(e.target.value)}
    className="w-full border p-3 rounded-lg"
  />

  <input
    type="tel"
    placeholder="Phone Number"
    value={phone}
    onChange={(e) =>
      setPhone(e.target.value.replace(/\D/g, ""))
    }
    className="w-full border p-3 rounded-lg"
  />

  <div>
    <label className="text-sm">Check-in</label>
    <input
      type="date"
      value={checkIn}
      min={new Date().toISOString().split("T")[0]}
      onChange={(e) => setCheckIn(e.target.value)}
      className="w-full border p-3 rounded-lg"
    />
  </div>

  <div>
    <label className="text-sm">Check-out</label>
    <input
      type="date"
      value={checkOut}
      min={checkIn}
      onChange={(e) => setCheckOut(e.target.value)}
      className="w-full border p-3 rounded-lg"
    />
  </div>

  <input
    type="number"
    min="1"
    value={people}
    onChange={(e) => setPeople(Number(e.target.value))}
    className="w-full border p-3 rounded-lg"
  />

  {/* PRICE BOX */}
  <div className="bg-gray-100 p-4 rounded-xl">
    <p className="text-sm text-gray-500">
      ${place.price} × {people} people
    </p>
    <p className="text-xl font-bold">
      Total: ${totalPrice}
    </p>
  </div>

  <button
    onClick={handlePayment}
    className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
  >
    Confirm Booking
  </button>

{/* PAYMENT MODAL */}
{paymentStep !== "form" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
    <div className="bg-white w-[400px] p-6 rounded-xl space-y-4">

      {paymentStep === "method" && (
        <>
          <h2 className="text-xl font-bold">Choose Payment Method</h2>

          <button
            onClick={() => simulatePayment("Telebirr")}
            className="w-full bg-green-600 text-white py-2 rounded-lg"
          >
            Pay with Telebirr
          </button>

          <button
            onClick={() => simulatePayment("CBE")}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Pay with CBE Birr
          </button>

          <button
            onClick={() => simulatePayment("Card")}
            className="w-full bg-black text-white py-2 rounded-lg"
          >
            Pay with Card (Demo)
          </button>
        </>
      )}

      {paymentStep === "processing" && (
        <div className="text-center space-y-2">
          <div className="animate-spin w-10 h-10 border-4 border-black border-t-transparent rounded-full mx-auto"></div>
          <p>Processing payment...</p>
        </div>
      )}

      {paymentStep === "success" && (
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold text-green-600">Payment Successful 🎉</h2>
          <p>Your booking is confirmed</p>

          <button
            onClick={() => setPaymentStep("form")}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      )}

    </div>
  </div>
)}

</div>
    </div>
  );
}