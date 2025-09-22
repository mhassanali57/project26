"use client";

import React from "react";
import Link from "next/link";

const Page: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 🌐 Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-700">Hassan Novels</h1>
          <ul className="flex gap-8 text-gray-700 font-medium">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Novels</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </nav>

      {/* 🎉 Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/50 w-full h-full absolute"></div>
        <div className="relative z-10 text-center px-6">
          <h2 className="text-5xl font-extrabold drop-shadow-lg">
            Dive Into the World of Novels ✨
          </h2>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Explore romantic, thriller, and classic novels — stories that stay with you forever.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-purple-700 px-6 py-3 rounded-full text-white font-semibold hover:bg-purple-800 transition"
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* 🛍️ Featured Novels */}
      <section className="flex-1 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-gray-800 text-center mb-10">
          Popular Novels
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
              title: "Pride & Prejudice",
              price: "$9.99",
            },
            {
              img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
              title: "The Great Gatsby",
              price: "$11.50",
            },
            {
              img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
              title: "Wuthering Heights",
              price: "$13.25",
            },
          ].map((novel) => (
            <div
              key={novel.title}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition group"
            >
              <img
                src={novel.img}
                alt={novel.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition"
              />
              <div className="p-6 text-center">
                <h4 className="text-xl font-semibold text-gray-800">{novel.title}</h4>
                <p className="text-gray-600 mt-2">{novel.price}</p>
                <button className="mt-4 bg-purple-700 text-white px-4 py-2 rounded-lg hover:bg-purple-800 transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 📩 Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between">
          <div>
            <h5 className="text-lg font-bold text-white">Hassan Novels</h5>
            <p className="mt-2">Your online novel store since 2025</p>
          </div>
          <div>
            <h5 className="text-lg font-bold text-white">Quick Links</h5>
            <ul className="mt-2 space-y-2">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/shop">Novels</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-bold text-white">Follow Us</h5>
            <p className="mt-2">Facebook | Twitter | Instagram</p>
          </div>
        </div>
        <p className="text-center text-gray-500 mt-6">
          © 2025 Hassan Novels. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default Page;
