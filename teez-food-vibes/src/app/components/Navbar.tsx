// // components/Navbar.js
// import { useState } from 'react';
// import Link from 'next/link';
// import { useAuth } from '../contexts/AuthContext';
// import { useRouter } from 'next/router';

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const { currentUser, logout } = useAuth();
//   const router = useRouter();

//   const handleLogout = async () => {
//     try {
//       await logout();
//       router.push('/');
//     } catch (error) {
//       console.error('Failed to log out');
//     }
//   };

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-40">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Link href="/">
//               <a className="flex-shrink-0 flex items-center">
//                 <span className="text-2xl font-bold text-red-600">Tee'z Food Vibes</span>
//               </a>
//             </Link>
//           </div>
          
//           <div className="hidden md:flex items-center space-x-8">
//             <Link href="/">
//               <a className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/' ? 'text-red-600' : ''}`}>
//                 Home
//               </a>
//             </Link>
//             <Link href="/menu">
//               <a className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/menu' ? 'text-red-600' : ''}`}>
//                 Menu
//               </a>
//             </Link>
//             <Link href="/reservation">
//               <a className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/reservation' ? 'text-red-600' : ''}`}>
//                 Reservations
//               </a>
//             </Link>
            
//             {currentUser ? (
//               <div className="flex items-center space-x-4">
//                 <span className="text-gray-700">Welcome, {currentUser.displayName || currentUser.email}</span>
//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="flex items-center space-x-4">
//                 <Link href="/login">
//                   <a className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium">
//                     Login
//                   </a>
//                 </Link>
//                 <Link href="/signup">
//                   <a className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium">
//                     Sign Up
//                   </a>
//                 </Link>
//               </div>
//             )}
//           </div>
          
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-red-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500"
//             >
//               <span className="sr-only">Open main menu</span>
//               {!isOpen ? (
//                 <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
//                 </svg>
//               ) : (
//                 <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
      
//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
//             <Link href="/">
//               <a className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/' ? 'text-red-600' : ''}`}>
//                 Home
//               </a>
//             </Link>
//             <Link href="/menu">
//               <a className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/menu' ? 'text-red-600' : ''}`}>
//                 Menu
//               </a>
//             </Link>
//             <Link href="/reservation">
//               <a className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/reservation' ? 'text-red-600' : ''}`}>
//                 Reservations
//               </a>
//             </Link>
            
//             {currentUser ? (
//               <>
//                 <div className="px-3 py-2 text-gray-700">
//                   Welcome, {currentUser.displayName || currentUser.email}
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link href="/login">
//                   <a className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium">
//                     Login
//                   </a>
//                 </Link>
//                 <Link href="/signup">
//                   <a className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium">
//                     Sign Up
//                   </a>
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }




import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/router';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Failed to log out');
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <span className="text-2xl font-bold text-red-600">Tee'z Food Vibes</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/' ? 'text-red-600' : ''}`}>
              Home
            </Link>
            <Link href="/menu" className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/menu' ? 'text-red-600' : ''}`}>
              Menu
            </Link>
            <Link href="/reservation" className={`text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium ${router.pathname === '/reservation' ? 'text-red-600' : ''}`}>
              Reservations
            </Link>
            
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {currentUser.displayName || currentUser.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium">
                  Login
                </Link>
                <Link href="/signup" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
          
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-red-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link href="/" className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/' ? 'text-red-600' : ''}`}>
              Home
            </Link>
            <Link href="/menu" className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/menu' ? 'text-red-600' : ''}`}>
              Menu
            </Link>
            <Link href="/reservation" className={`text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium ${router.pathname === '/reservation' ? 'text-red-600' : ''}`}>
              Reservations
            </Link>
            
            {currentUser ? (
              <>
                <div className="px-3 py-2 text-gray-700">
                  Welcome, {currentUser.displayName || currentUser.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium">
                  Login
                </Link>
                <Link href="/signup" className="text-gray-700 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}