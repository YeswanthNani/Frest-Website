import React from 'react';

const Hero = () => {

  const backgroundImageStyle = {
    
    backgroundImage: `url('https://imageio.forbes.com/specials-images/imageserve/5e3b19a88b6cf300071df10a/0x0.jpg?format=jpg&crop=6000,3375,x0,y303,safe&height=900&width=1600&fit=bounds')`, 
    backgroundSize: 'fit',
    backgroundPosition: 'center',
    
  };

  return (
    <section 
      id="home" 
     
      style={backgroundImageStyle} 
      className="w-full h-[100vh] flex items-center relative after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-full after:bg-purple-900/30"
    >
     
      
      <div className="flex flex-col md:flex-row items-center px-4 md:px-8 lg:px-16 w-full relative z-10">
        <div className="md:w-full"> 
          
          <h1 className="text-6xl font-extrabold text-white mb-4 uppercase tracking-wider">
            KEEP IT FREST
          </h1>
          <p className="text-2xl text-white mb-8">
            Refreshing, Pre-Mixed Cocktails <br /> Made with Natural Ingredients
          </p>
       
          <a 
            href="#shop" 
            className="inline-block border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-purple-700 transition"
          >
            Shop Now
          </a>
        </div>
        
       
      </div>
    </section>
  );
};

export default Hero;    