import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      alert("Fill all fields");
      return;
    }

    const { error } = await supabase.from("contacts").insert({
      name,
      email,
      message,
    });

    if (error) {
      alert("Error sending message");
    } else {
      alert("Message sent ✅");
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <div className="pt-24 max-w-xl mx-auto p-6 space-y-4">

      <h1 className="text-3xl font-bold">Contact Us</h1>

      <input
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-3 rounded"
      />

      <input
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-3 rounded"
      />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border p-3 rounded"
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-black text-white py-3 rounded"
      >
        Send Message
      </button>
    </div>
  );
}