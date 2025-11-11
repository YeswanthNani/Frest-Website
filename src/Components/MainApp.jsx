import React from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
// import NaturalIngredients from './NaturalIngredients';
import ProductShowcase from './ProductShowcase';
import Recipes from './Recipes';
import Blog from './Blog';
import About from './About';
import Footer from './Footer';

function MainApp() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero />
      {/* <NaturalIngredients /> */}
      <ProductShowcase />
      <Recipes />
      <Blog />
      <About />
      <Footer />
    </div>
  );
}

export default MainApp;