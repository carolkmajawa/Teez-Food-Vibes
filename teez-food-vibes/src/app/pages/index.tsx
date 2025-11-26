// // pages/index.js
// import { useState, useEffect } from 'react';
// import Head from 'next/head';
// import Image from 'next/image';
// import { useRouter } from 'next/router';
// import { useAuth } from '../contexts/AuthContext';
// import MenuPreview from '../components/MenuPreview';
// import Testimonials from '../components/Testimonials';
// import ReservationForm from '../components/ReservationForm';

// export default function Home() {
//   const [currentBg, setCurrentBg] = useState(0);
//   const { currentUser } = useAuth();
//   const router = useRouter();

//   const backgrounds = [
//     '/images/restaurant-interior.jpg',
//     '/images/food-spread.jpg',
//     '/images/chef-cooking.jpg',
//     '/images/dining-area.jpg'
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentBg((prev) => (prev + 1) % backgrounds.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const handleOrderNow = () => {
//     if (currentUser) {
//       router.push('/menu');
//     } else {
//       router.push('/login?redirect=/menu');
//     }
//   };

//   const handleReserveTable = () => {
//     if (currentUser) {
//       router.push('/reservation');
//     } else {
//       router.push('/login?redirect=/reservation');
//     }
//   };

//   return (
//     <>
//       <Head>
//         <title>Tee'z Food Vibes - Experience the Flavor</title>
//         <meta name="description" content="Tee'z Food Vibes - A culinary journey that tantalizes your taste buds" />
//         <link rel="icon" href="/favicon.ico" />
//       </Head>

//       {/* Hero Section with Dynamic Background */}
//       <section className="relative h-screen overflow-hidden">
//         <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
//           <Image
//             src={backgrounds[currentBg]}
//             alt="Restaurant background"
//             layout="fill"
//             objectFit="cover"
//             className="opacity-80"
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>
//         </div>
        
//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
//           <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-pulse">Tee'z Food Vibes</h1>
//           <p className="text-xl md:text-2xl mb-8 max-w-2xl">Experience a culinary journey that tantalizes your taste buds and feeds your soul</p>
//           <div className="flex flex-col sm:flex-row gap-4">
//             <button 
//               onClick={handleOrderNow}
//               className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full transition-all transform hover:scale-105"
//             >
//               Order Now
//             </button>
//             <button 
//               onClick={handleReserveTable}
//               className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold rounded-full transition-all transform hover:scale-105"
//             >
//               Reserve a Table
//             </button>
//           </div>
//         </div>
        
//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//           </svg>
//         </div>
//       </section>

//       {/* About Section */}
//       <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-red-50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">About Tee'z Food Vibes</h2>
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <p className="text-lg mb-6 text-gray-700">
//                 Welcome to Tee'z Food Vibes, where culinary artistry meets vibrant atmosphere. Our restaurant is a celebration of flavors, cultures, and the joy of sharing good food.
//               </p>
//               <p className="text-lg mb-6 text-gray-700">
//                 Founded with a passion for creating memorable dining experiences, Tee'z Food Vibes brings together the finest ingredients, innovative recipes, and warm hospitality to create a space where food lovers can gather, connect, and indulge.
//               </p>
//               <p className="text-lg text-gray-700">
//                 Whether you're looking for a casual meal with friends, a romantic dinner, or a special celebration, our diverse menu and inviting ambiance make every visit a special occasion.
//               </p>
//             </div>
//             <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
//               <Image
//                 src="/images/restaurant-interior.jpg"
//                 alt="Restaurant interior"
//                 layout="fill"
//                 objectFit="cover"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Menu Preview Section */}
//       <MenuPreview />

//       {/* Testimonials Section */}
//       <Testimonials />

//       {/* Reservation CTA Section */}
//       <section className="py-20 px-4 bg-gradient-to-r from-red-600 to-yellow-500 text-white">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-4xl font-bold mb-6">Ready to Experience Tee'z Food Vibes?</h2>
//           <p className="text-xl mb-8">Book your table now and get ready for an unforgettable culinary journey</p>
//           <ReservationForm />
//         </div>
//       </section>
//     </>
//   );
// }


import { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import MenuPreview from '../components/MenuPreview';
import Testimonials from '../components/Testimonials';
import ReservationForm from '../components/ReservationForm';

export default function Home() {
  const [currentBg, setCurrentBg] = useState(0);
  const { currentUser } = useAuth();
  const router = useRouter();

  const backgrounds = [
    '/images/restaurant-interior.jpg',
    '/images/food-spread.jpg',
    '/images/chef-cooking.jpg',
    '/images/dining-area.jpg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleOrderNow = () => {
    if (currentUser) {
      router.push('/menu');
    } else {
      router.push('/login?redirect=/menu');
    }
  };

  const handleReserveTable = () => {
    if (currentUser) {
      router.push('/reservation');
    } else {
      router.push('/login?redirect=/reservation');
    }
  };

  return (
    <>
      <Head>
        <title>Tee'z Food Vibes - Experience the Flavor</title>
        <meta name="description" content="Tee'z Food Vibes - A culinary journey that tantalizes your taste buds" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section with Dynamic Background */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
          <Image
            src={backgrounds[currentBg]}
            alt="Restaurant background"
            fill
            className="object-cover opacity-80"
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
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
                src="/images/restaurant-interior.jpg"
                alt="Restaurant interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <MenuPreview />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Reservation CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-red-600 to-yellow-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Tee'z Food Vibes?</h2>
          <p className="text-xl mb-8">Book your table now and get ready for an unforgettable culinary journey</p>
          <ReservationForm />
        </div>
      </section>
    </>
  );
}