// // components/ReservationForm.js
// import { useState } from 'react';
// import { useRouter } from 'next/router';
// import { useAuth } from '../contexts/AuthContext'

// export default function ReservationForm() {
//   const [date, setDate] = useState('');
//   const [time, setTime] = useState('');
//   const [guests, setGuests] = useState(2);
//   const [submitted, setSubmitted] = useState(false);
//   const { currentUser } = useAuth();
//   const router = useRouter();
  
//   const timeSlots = [
//     '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
//     '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
//   ];
  
//   const handleSubmit = (e: React.SyntheticEvent) => {
//     e.preventDefault();
    
//     if (!currentUser) {
//       router.push(`/login?redirect=/reservation?date=${date}&time=${time}&guests=${guests}`);
//       return;
//     }
    
//     // In a real app, this would send the reservation to a server
//     setSubmitted(true);
//   };
  
//   if (submitted) {
//     return (
//       <div className="bg-white p-6 rounded-lg">
//         <h3 className="text-2xl font-bold text-gray-900 mb-4">Reservation Request Received!</h3>
//         <p className="text-gray-600">We'll send a confirmation to your email shortly.</p>
//       </div>
//     );
//   }
  
//   return (
//     <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//         <div>
//           <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
//             Date
//           </label>
//           <input
//             type="date"
//             id="date"
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             min={new Date().toISOString().split('T')[0]}
//           />
//         </div>
        
//         <div>
//           <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
//             Time
//           </label>
//           <select
//             id="time"
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//           >
//             <option value="">Select a time</option>
//             {timeSlots.map(slot => (
//               <option key={slot} value={slot}>{slot}</option>
//             ))}
//           </select>
//         </div>
        
//         <div>
//           <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
//             Guests
//           </label>
//           <select
//             id="guests"
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
//             value={guests}
//             onChange={(e) => setGuests(parseInt(e.target.value))}
//           >
//             {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
//               <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
//             ))}
//           </select>
//         </div>
//       </div>
      
//       <button
//         type="submit"
//         className="w-full py-2 px-4 bg-white text-red-600 border-2 border-white hover:bg-red-600 hover:text-white font-bold rounded-full transition-colors"
//       >
//         Reserve Now
//       </button>
//     </form>
//   );
// }



import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';

export default function ReservationForm() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [submitted, setSubmitted] = useState(false);
  const { currentUser } = useAuth();
  const router = useRouter();
  
  const timeSlots = [
    '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
    '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
  ];
  
  const handleSubmit = (e:React.SyntheticEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      router.push(`/login?redirect=/reservation?date=${date}&time=${time}&guests=${guests}`);
      return;
    }
    
    // In a real app, this would send the reservation to a server
    setSubmitted(true);
  };
  
  if (submitted) {
    return (
      <div className="bg-white p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Reservation Request Received!</h3>
        <p className="text-gray-600">We'll send a confirmation to your email shortly.</p>
      </div>
    );
  }
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            id="date"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
            Time
          </label>
          <select
            id="time"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="">Select a time</option>
            {timeSlots.map(slot => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
            Guests
          </label>
          <select
            id="guests"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
      </div>
      
      <button
        type="submit"
        className="w-full py-2 px-4 bg-white text-red-600 border-2 border-white hover:bg-red-600 hover:text-white font-bold rounded-full transition-colors"
      >
        Reserve Now
      </button>
    </form>
  );
}