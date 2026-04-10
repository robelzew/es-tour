import React from "react";

export default function Contact() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <p>
              <span className="font-semibold">Address:</span> Addis Ababa, Ethiopia
            </p>
            <p>
              <span className="font-semibold">Email:</span> info@estour.com
            </p>
            <p>
              <span className="font-semibold">Phone:</span> +251 911 000 000
            </p>
            <p>
              Follow us on social media for latest tours and updates!
            </p>
          </div>

          {/* Contact Form */}
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg text-black"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg text-black"
            />
            <textarea
              placeholder="Your Message"
              className="p-3 rounded-lg text-black"
              rows="4"
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 py-3 rounded-lg text-white font-semibold hover:bg-yellow-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}