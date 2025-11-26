// pages/menu.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/router';

// Define the type for menu items
type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

// Define the valid categories as a union of literal types
type Category = 'appetizers' | 'mains' | 'desserts' | 'beverages';

// Define the menu items object with explicit typing
const menuItems: Record<Category, MenuItem[]> = {
  appetizers: [
    { id: 1, name: 'Crispy Calamari', description: 'Fresh squid rings lightly breaded and fried to perfection', price: 12.99, image: '/images/calamari.jpg' },
    { id: 2, name: 'Bruschetta Trio', description: 'Toasted bread with tomato, mushroom, and olive tapenade toppings', price: 10.99, image: '/images/bruschetta.jpg' },
    { id: 3, name: 'Spinach Artichoke Dip', description: 'Creamy blend of spinach and artichokes served with tortilla chips', price: 11.99, image: '/images/spinach-dip.jpg' },
    { id: 4, name: 'Chicken Wings', description: 'Crispy wings tossed in your choice of sauce', price: 13.99, image: '/images/wings.jpg' }
  ],
  mains: [
    { id: 5, name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce and seasonal vegetables', price: 24.99, image: '/images/salmon.jpg' },
    { id: 6, name: 'Ribeye Steak', description: '12oz ribeye grilled to your preference with garlic mashed potatoes', price: 32.99, image: '/images/steak.jpg' },
    { id: 7, name: 'Chicken Parmesan', description: 'Breaded chicken breast topped with marinara and mozzarella', price: 21.99, image: '/images/chicken-parm.jpg' },
    { id: 8, name: 'Vegetable Pasta', description: 'Penne with roasted vegetables in a garlic cream sauce', price: 18.99, image: '/images/veggie-pasta.jpg' }
  ],
  desserts: [
    { id: 9, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream', price: 9.99, image: '/images/lava-cake.jpg' },
    { id: 10, name: 'Tiramisu', description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', price: 8.99, image: '/images/tiramisu.jpg' },
    { id: 11, name: 'New York Cheesecake', description: 'Rich and creamy cheesecake with a graham cracker crust', price: 8.99, image: '/images/cheesecake.jpg' },
    { id: 12, name: 'Fruit Tart', description: 'Fresh seasonal fruits on a vanilla custard tart', price: 7.99, image: '/images/fruit-tart.jpg' }
  ],
  beverages: [
    { id: 13, name: 'Craft Beer Selection', description: 'Local and international craft beers', price: 6.99, image: '/images/beer.jpg' },
    { id: 14, name: 'Wine by the Glass', description: 'Red, white, and rosé options available', price: 8.99, image: '/images/wine.jpg' },
    { id: 15, name: 'Signature Cocktails', description: 'Unique creations by our mixologists', price: 12.99, image: '/images/cocktail.jpg' },
    { id: 16, name: 'Fresh Juices', description: 'Daily selection of fresh squeezed juices', price: 5.99, image: '/images/juice.jpg' }
  ]
};

export default function Menu() {
  // Initialize with a valid category and explicitly type the state
  const [activeCategory, setActiveCategory] = useState<Category>('appetizers');
  const [cart, setCart] = useState<(MenuItem & { quantity: number })[]>([]);
  const [showCart, setShowCart] = useState(false);
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login?redirect=/menu');
    }
  }, [currentUser, router]);

  // Define menu categories with explicit typing
  const menuCategories: { id: Category; name: string }[] = [
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ];

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 } 
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const checkout = () => {
    if (cart.length === 0) return;
    
    // In a real app, this would process the payment
    alert(`Order placed! Total: $${getTotalPrice()}`);
    setCart([]);
    setShowCart(false);
  };

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Menu - Tee'z Food Vibes</title>
        <meta name="description" content="Explore our delicious menu at Tee'z Food Vibes" />
      </Head>
      
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h1>
            <p className="text-xl text-gray-600">Discover our delicious offerings</p>
          </div>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center mb-8 border-b border-gray-200">
            {menuCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 text-sm font-medium ${
                  activeCategory === category.id
                    ? 'text-red-600 border-b-2 border-red-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {menuItems[activeCategory].map(item => (
              <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={item.image}
                    alt={item.name}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">${item.price}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Cart Button */}
          <button
            onClick={() => setShowCart(!showCart)}
            className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black rounded-full h-6 w-6 flex items-center justify-center text-sm font-bold">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
          
          {/* Cart Sidebar */}
          {showCart && (
            <div className="fixed inset-0 z-50 overflow-hidden">
              <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowCart(false)}></div>
              <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold">Your Order</h2>
                    <button
                      onClick={() => setShowCart(false)}
                      className="p-2 rounded-md hover:bg-gray-100"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-4">
                    {cart.length === 0 ? (
                      <p className="text-center text-gray-500 py-8">Your cart is empty</p>
                    ) : (
                      <div className="space-y-4">
                        {cart.map(item => (
                          <div key={item.id} className="flex items-center space-x-4">
                            <div className="relative h-16 w-16 rounded-md overflow-hidden">
                              <Image
                                src={item.image}
                                alt={item.name}
                                layout="fill"
                                objectFit="cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium">{item.name}</h3>
                              <p className="text-gray-500">${item.price}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1 rounded-md hover:bg-gray-100"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 rounded-md hover:bg-gray-100"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 rounded-md hover:bg-gray-100"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {cart.length > 0 && (
                    <div className="border-t p-4">
                      <div className="flex justify-between mb-4">
                        <span className="text-lg font-semibold">Total:</span>
                        <span className="text-lg font-semibold">${getTotalPrice()}</span>
                      </div>
                      <button
                        onClick={checkout}
                        className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                      >
                        Checkout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}