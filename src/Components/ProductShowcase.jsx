import React, { useState } from 'react';

const ProductShowcase = () => {
  const [cart, setCart] = useState(0);
  
  const products = [
    { 
      name: 'Blueberry Zest', 
      image: 'https://static.wixstatic.com/media/84770f_1d05e1fa3a4b494883aaacb5209847e7~mv2.jpg/v1/fill/w_625,h_625,al_c,q_85,usm_0.66_1.00_0.01/84770f_1d05e1fa3a4b494883aaacb5209847e7~mv2.webp',
   
      price: '$10.00' 
    },
    { 
      name: 'Plum Haze', 
      image: 'https://static.wixstatic.com/media/84770f_e14c5895aefe4281b455c43179784650~mv2.jpg/v1/fit/w_500,h_500,q_90/file.jpg',
      price: '$10.00' 
    },
    { 
      name: 'Ginger Tangerine', 
      image: 'https://static.wixstatic.com/media/84770f_8986d309bb764826a2dd4a6ded1cb443~mv2.jpg/v1/fill/w_552,h_552,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/84770f_8986d309bb764826a2dd4a6ded1cb443~mv2.jpg',
      price: '$10.00' 
    },
    { 
      name: 'Lime Margarita', 
      image: 'https://static.wixstatic.com/media/84770f_c933e93fe7d842829aefd55a4c422345~mv2.jpg/v1/fill/w_625,h_625,al_c,q_85,usm_0.66_1.00_0.01/84770f_c933e93fe7d842829aefd55a4c422345~mv2.webp',
      price: '$10.00' 
    }
  ];

  const handleAddToCart = () => {
    setCart(cart + 1);
  };

  return (
    <section id="shop" className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-800 mb-2">WHAT'S YOUR FLAVOR?</h2>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="w-32 h-40 rounded-lg mx-auto mb-4 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-700 font-bold">{product.price}</p>
              <button 
                onClick={handleAddToCart}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <a href="#shop" className="inline-block bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-700 transition">Shop Now</a>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;