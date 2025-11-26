// // components/Testimonials.js
// import { useState, useEffect } from 'react';
// import Image from 'next/image';

// export default function Testimonials() {
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
//   const testimonials = [
//     {
//       id: 1,
//       name: 'Sarah Johnson',
//       text: 'The food at Tee\'z Food Vibes is absolutely incredible! Every dish is a work of art, and the flavors are out of this world. I can\'t wait to go back!',
//       rating: 5,
//       image: '/images/customer1.jpg'
//     },
//     {
//       id: 2,
//       name: 'Michael Chen',
//       text: 'I celebrated my anniversary at Tee\'z Food Vibes and it was perfect. The ambiance, the service, and especially the food made it a night to remember.',
//       rating: 5,
//       image: '/images/customer2.jpg'
//     },
//     {
//       id: 3,
//       name: 'Emily Rodriguez',
//       text: 'As a foodie, I\'m always looking for unique dining experiences, and Tee\'z Food Vibes delivers every time. The chef\'s special is a must-try!',
//       rating: 5,
//       image: '/images/customer3.jpg'
//     }
//   ];
  
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [testimonials.length]);
  
//   return (
//     <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-red-50">
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Customers Say</h2>
        
//         <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
//           <div className="flex flex-col md:flex-row items-center mb-6">
//             <div className="relative h-20 w-20 rounded-full overflow-hidden mb-4 md:mb-0 md:mr-6">
//               <Image
//                 src={testimonials[currentTestimonial].image}
//                 alt={testimonials[currentTestimonial].name}
//                 layout="fill"
//                 objectFit="cover"
//               />
//             </div>
//             <div>
//               <h3 className="text-xl font-semibold text-gray-900">{testimonials[currentTestimonial].name}</h3>
//               <div className="flex mt-1">
//                 {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//                   <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                 ))}
//               </div>
//             </div>
//           </div>
          
//           <p className="text-lg text-gray-700 italic mb-6">"{testimonials[currentTestimonial].text}"</p>
          
//           <div className="flex justify-center space-x-2">
//             {testimonials.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentTestimonial(index)}
//                 className={`h-2 w-2 rounded-full ${
//                   index === currentTestimonial ? 'bg-red-600' : 'bg-gray-300'
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      text: 'The food at Tee\'z Food Vibes is absolutely incredible! Every dish is a work of art, and the flavors are out of this world. I can\'t wait to go back!',
      rating: 5,
      image: '/images/customer1.jpg'
    },
    {
      id: 2,
      name: 'Michael Chen',
      text: 'I celebrated my anniversary at Tee\'z Food Vibes and it was perfect. The ambiance, the service, and especially the food made it a night to remember.',
      rating: 5,
      image: '/images/customer2.jpg'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      text: 'As a foodie, I\'m always looking for unique dining experiences, and Tee\'z Food Vibes delivers every time. The chef\'s special is a must-try!',
      rating: 5,
      image: '/images/customer3.jpg'
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);
  
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-yellow-50 to-red-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Customers Say</h2>
        
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center mb-6">
            <div className="relative h-20 w-20 rounded-full overflow-hidden mb-4 md:mb-0 md:mr-6">
              <Image
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                width={80}
                height={80}
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{testimonials[currentTestimonial].name}</h3>
              <div className="flex mt-1">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          
          <p className="text-lg text-gray-700 italic mb-6">"{testimonials[currentTestimonial].text}"</p>
          
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-2 w-2 rounded-full ${
                  index === currentTestimonial ? 'bg-red-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}