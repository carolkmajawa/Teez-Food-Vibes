// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HomePage() {
  const [currentBg, setCurrentBg] = useState(0);

  const backgrounds = [
    'https://via.placeholder.com/1920x1080/333/fff?text=Restaurant+Interior',
    'https://via.placeholder.com/1920x1080/444/fff?text=Food+Spread',
    'https://via.placeholder.com/1920x1080/555/fff?text=Chef+Cooking',
    'https://via.placeholder.com/1920x1080/666/fff?text=Dining+Area'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleOrderNow = () => {
    window.location.href = '/menu';
  };

  const handleReserveTable = () => {
    window.location.href = '/reservation';
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
          <Image
            src={backgrounds[currentBg]}
            alt="Restaurant background"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-pulse">Tee'z Food Vibes</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">Experience a culinary journey that tantalizes your taste buds and feeds your soul</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleOrderNow}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full transition-all transform hover:scale-105"
            >
              Order Now
            </button>
            <button 
              onClick={handleReserveTable}
              className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold rounded-full transition-all transform hover:scale-105"
            >
              Reserve a Table
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">About Tee'z Food Vibes</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg mb-6 text-gray-700">
                Welcome to Tee'z Food Vibes, where culinary artistry meets vibrant atmosphere. Our restaurant is a celebration of flavors, cultures, and the joy of sharing good food.
              </p>
              <p className="text-lg mb-6 text-gray-700">
                Founded with a passion for creating memorable dining experiences, Tee'z Food Vibes brings together the finest ingredients, innovative recipes, and warm hospitality to create a space where food lovers can gather, connect, and indulge.
              </p>
              <p className="text-lg text-gray-700">
                Whether you're looking for a casual meal with friends, a romantic dinner, or a special celebration, our diverse menu and inviting ambiance make every visit a special occasion.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://via.placeholder.com/600x400/333/fff?text=Restaurant+Interior"
                alt="Restaurant interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Menu</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Crispy Calamari', price: '$12.99', desc: 'Fresh squid rings lightly breaded' },
              { name: 'Grilled Salmon', price: '$24.99', desc: 'Atlantic salmon with lemon butter' },
              { name: 'Chocolate Lava Cake', price: '$9.99', desc: 'Warm chocolate cake with molten center' }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <div className="h-32 bg-gray-200 rounded mb-4"></div>
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-2">{item.desc}</p>
                <p className="text-2xl font-bold text-red-600">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-red-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Customers Say</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="h-16 w-16 rounded-full bg-gray-200 mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold">Sarah Johnson</h3>
                <div className="text-yellow-400">★★★★★</div>
              </div>
            </div>
            <p className="text-lg italic text-gray-700">"The food at Tee'z Food Vibes is absolutely incredible! Every dish is a work of art."</p>
          </div>
        </div>
      </section>

      {/* Reservation CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-red-600 to-yellow-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Tee'z Food Vibes?</h2>
          <p className="text-xl mb-8">Book your table now and get ready for an unforgettable culinary journey</p>
          <button className="px-8 py-3 bg-white text-red-600 font-bold rounded-full hover:bg-gray-100 transition-colors">
            Reserve Your Table
          </button>
        </div>
      </section>
    </>
  );
}