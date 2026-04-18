import React from "react";

  export default function Footer() {
  return (
    <div className="bg-black text-white p-10 mt-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        <div>
          <h2 className="text-xl font-bold">ES Tour 🌍</h2>
          <p className="text-gray-400">
            Explore the world with us.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Follow Us</h3>

          <div className="flex gap-4">

            <a
              href="https://www.instagram.com/explore/tags/travel/"
              target="_blank"
            >
              Instagram
            </a>

            <a
              href="https://www.tiktok.com/search?q=travel"
              target="_blank"
            >
              TikTok
            </a>

            <a
              href="https://twitter.com/search?q=travel"
              target="_blank"
            >
              Twitter
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}