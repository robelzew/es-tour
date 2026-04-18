import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    birthdate: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!form.birthdate) {
      newErrors.birthdate = "Birthdate is required";
    }

    if (!form.email.includes("@")) {
      newErrors.email = "Invalid email";
    }

    if (!form.phone.match(/^[0-9]{10}$/)) {
      newErrors.phone = "Invalid phone number";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSignup = async () => {
  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  const { data : _data, error } = await supabase.auth.signUp({
    email: form.email,
    password: form.password,
    options: {
      data: {
        full_name: form.fullName,
        username: form.username,
        phone: form.phone,
        birthdate: form.birthdate,
      },
    },
  });

  if (error) {
    alert(error.message);
  } else {
    alert("Check your email to confirm signup!");
  }
};

  return (
    <div className="pt-24 flex justify-center px-4">
      <div className="w-full max-w-md p-6 border rounded-2xl space-y-4">

        <h2 className="text-2xl font-bold">Create Account</h2>

        {/* Full Name */}
        <input
          name="fullName"
          placeholder="Full Name"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}

        {/* Username */}
        <input
          name="username"
          placeholder="Username"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}

        {/* Birthdate */}
        <input
          type="date"
          name="birthdate"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.birthdate && <p className="text-red-500 text-sm">{errors.birthdate}</p>}

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        {/* Phone */}
        <input
          name="phone"
          placeholder="Phone Number"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        {/* Confirm Password */}
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="w-full p-3 border rounded-xl"
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
        )}

        {/* Button */}
        <button
          onClick={handleSignup}
          className="w-full bg-black text-white p-3 rounded-xl hover:bg-gray-800 transition"
        >
          Sign Up
        </button>

      </div>
    </div>
  );
}