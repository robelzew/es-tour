import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const navigate = useNavigate();
 
  const [user, setUser] = useState(null);
  
  useEffect(() => {
  // get current user
  supabase.auth.getUser().then(({ data }) => {
    setUser(data.user);
  });

  // listen for login/logout changes
  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setUser(session?.user || null);
    }
  );

  return () => {
    listener.subscription.unsubscribe();
  };
}, []);
  return (
    <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 border-b">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold cursor-pointer"
        >
          ES Tour 🌍
        </h1>

        {/* Right side */}
        <div className="flex gap-6 text-sm items-center">

  {/* ALWAYS VISIBLE */}
  <span onClick={() => navigate("/about")} className="cursor-pointer">
    About
  </span>
  <span onClick={() => navigate("/contact")} className="cursor-pointer">
    Contact
  </span>

  {user ? (
    <>
      <span className="font-semibold">
        👋 {user.user_metadata?.full_name || "User"}
      </span>

      {/* ✅ SHOW ONLY WHEN LOGGED IN */}
      <span
        onClick={() => navigate("/dashboard")}
        className="cursor-pointer hover:text-gray-500"
      >
        Dashboard
      </span>

      <span
        onClick={async () => {
          await supabase.auth.signOut();
          window.location.reload();
        }}
        className="cursor-pointer text-red-500"
      >
        Logout
      </span>
    </>
  ) : (
    <>
      <span onClick={() => navigate("/login")} className="cursor-pointer">
        Login
      </span>
      <span onClick={() => navigate("/signup")} className="cursor-pointer">
        Sign Up
      </span>
    </>
  )}

</div>

        </div>
      </div>
    
  );
}