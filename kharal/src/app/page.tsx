// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-yellow-500">BrightLights</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain premium quality{" "}
          <span className="font-semibold text-yellow-600">Lights</span> jo aapke
          ghar, office aur outdoor spaces ko stylish aur energy-efficient
          banate hain.
        </p>
        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full font-semibold transition">
          Discover Lights
        </button>
      </section>

      {/* Categories Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-yellow-500 mb-3">
            Home Lights
          </h2>
          <p className="text-gray-600">
            Stylish aur energy-efficient lights jo har room ko modern look dete
            hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-yellow-500 mb-3">
            Office Lights
          </h2>
          <p className="text-gray-600">
            Bright aur comfortable lighting solutions jo productivity improve
            karte hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-yellow-500 mb-3">
            Decorative Lights
          </h2>
          <p className="text-gray-600">
            Fancy aur colorful decorative lights jo events aur parties ke liye
            perfect hain.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} BrightLights. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
