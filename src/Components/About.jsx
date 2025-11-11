import React from 'react';

const About = () => {
  const cornerImages = [
    { 
      image: 'https://abarabove.com/wp-content/uploads/2019/01/cozy-cocktail-with-bitters-and-simple-syrup-with-maraschino-cherry-480x270.jpg',
      alt: 'Hand holding cocktail',
      position: 'top-left'
    },
    { 
      image: 'https://thumbs.dreamstime.com/b/orange-fruit-slices-flying-dripping-colored-background-220983856.jpg',
      alt: 'Sliced orange',
      position: 'top-right'
    },
    { 
      image: 'https://saltandbaker.com/wp-content/uploads/2021/08/Blue-Lagoon-Mocktail-featured.jpg',
      alt: 'Person holding drink',
      position: 'bottom-left'
    },
    { 
      image: 'https://st4.depositphotos.com/16122460/26316/i/450/depositphotos_263164230-stock-photo-beautiful-young-woman-with-glass.jpg',
      alt: 'Dark cocktail in glass',
      position: 'bottom-right'
    }
  ];

  const getPositionClasses = (position) => {
    switch(position) {
      case 'top-left':
        return 'top-8 left-8';
      case 'top-right':
        return 'top-8 right-8';
      case 'bottom-left':
        return 'bottom-8 left-8';
      case 'bottom-right':
        return 'bottom-8 right-8';
      default:
        return '';
    }
  };

  return (
    <section id="about" className="bg-purple-100 -py-10 relative">
    
      {cornerImages.map((item, index) => (
        <div 
          key={index} 
          className={`absolute ${getPositionClasses(item.position)} w-48 h-50 md:w-64 md:h-64  rounded-lg overflow-hidden shadow-lg`}
        >
          <img 
            src={item.image} 
            alt={item.alt}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      
      
      <div className="container mx-auto px-4 flex items-center justify-center min-h-[700px]">
        <div className="text-center max-w-2xl">
          <h2 className="text-4xl font-bold text-purple-800 mb-2">THE FREST WAY</h2>
          <p className="text-xl text-purple-700 mb-8">How we got our flavor</p>
          
          <div className="text-left">
            <p className="text-gray-700 mb-6">At FREST, we believe in creating exceptional cocktails using only the finest natural ingredients. Our journey began with a simple mission: to make premium, ready-to-drink cocktails that don't compromise on quality or taste.</p>
            <p className="text-gray-700 mb-6">Every bottle is crafted with care, combining premium spirits with organic fruits and botanicals. We're committed to sustainability, from our sourcing practices to our packaging.</p>
            <div className="text-center">
              <button className="bg-purple-700 text-white px-6 py-3 rounded-full hover:bg-purple-800 transition inline-block">
                See How
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;