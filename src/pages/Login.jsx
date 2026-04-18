import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert(error.message);
    return;
  }

  const user = data.user;

  console.log("Logged in:", user);

  // 🔍 Check if profile exists
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) {
    console.log("Creating profile with REAL data...");

    const meta = user.user_metadata;

    const { error: insertError } = await supabase
      .from("profiles")
      .insert([
        {
          id: user.id,
          full_name: meta.full_name,
          username: meta.username,
          phone: meta.phone,
          birthdate: meta.birthdate,
        },
      ]);

    if (insertError) {
      console.log(insertError);
    } else {
      console.log("Profile created!");
    }
  } else {
    console.log("Profile exists:", profile);
  }
   
  navigate("/");

  };
  return (
    <div className="pt-24 flex justify-center">

      <div className="w-full max-w-md p-6 border rounded-2xl">

        <h2 className="text-2xl font-bold mb-6">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 border rounded-xl"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 border rounded-xl"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-3 rounded-xl"
        >
          Login
        </button>
<button
  onClick={async () => {
    await supabase.auth.signInWithOAuth({
  provider: "google",
  options: {
    redirectTo: "http://localhost:5173/"
  }
});
  }}
  className="w-full mt-4 border p-3 rounded-xl"
>
  Continue with Google
</button>
      </div>
    </div>
  );
}