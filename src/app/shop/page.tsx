"use client";

import React from "react";

const ShopPage: React.FC = () => {
  const novels = [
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
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-12">
        Available Novels
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {novels.map((novel) => (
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
    </div>
  );
};

export default ShopPage;
