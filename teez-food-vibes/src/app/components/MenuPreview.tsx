// components/MenuPreview.js
import { useState } from 'react';
import Image from 'next/image';

// Define the type for menu items
type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
};

// Define the valid categories as a union of literal types
type Category = 'appetizers' | 'mains' | 'desserts';

// Define the menu items object with explicit typing
const menuItems: Record<Category, MenuItem[]> = {
  appetizers: [
    { id: 1, name: 'Crispy Calamari', description: 'Fresh squid rings lightly breaded and fried to perfection', price: 12.99 },
    { id: 2, name: 'Bruschetta Trio', description: 'Toasted bread with tomato, mushroom, and olive tapenade toppings', price: 10.99 }
  ],
  mains: [
    { id: 3, name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce and seasonal vegetables', price: 24.99 },
    { id: 4, name: 'Ribeye Steak', description: '12oz ribeye grilled to your preference with garlic mashed potatoes', price: 32.99 }
  ],
  desserts: [
    { id: 5, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream', price: 9.99 },
    { id: 6, name: 'Tiramisu', description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', price: 8.99 }
  ]
};

export default function MenuPreview() {
  // Initialize with a valid category and explicitly type the state
  const [activeTab, setActiveTab] = useState<Category>('appetizers');
  
  // Get the categories as an array of valid keys
  const categories: Category[] = Object.keys(menuItems) as Category[];
  
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Menu</h2>
        
        <div className="flex flex-wrap justify-center mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 m-2 text-sm font-medium rounded-full ${
                activeTab === category
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {menuItems[activeTab].map(item => (
            <div key={item.id} className="flex items-start space-x-4">
              <div className="relative h-24 w-24 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={`/images/${item.name.toLowerCase().replace(/\s+/g, '-')}.jpg`}
                  alt={item.name}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                <p className="text-gray-600 mb-2">{item.description}</p>
                <span className="text-lg font-bold text-red-600">${item.price}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/menu" className="inline-block px-8 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors">
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}