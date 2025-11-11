import React from 'react';

const Recipes = () => {
  const recipes = [
    { 
      name: 'Grapefruit Fizz', 
      desc: 'A refreshing blend of grapefruit and FREST Blueberry Zest',
      image: 'https://houseandhome.com/wp-content/uploads/2015/08/Summer-Sipper-Recipes-Grapefruit-Gin-Fizz-MY14.jpg',
    },
    { 
      name: 'Lemon Herb Delight', 
      desc: 'Fresh lemon and rosemary with FREST Lime Margarita',
      image: 'https://mindfulmocktail.com/wp-content/uploads/2021/08/lemon-mocktail-recipe-819x1024.jpg',
    },
    { 
      name: 'Orange Rosemary Twist', 
      desc: 'Citrus and herb notes with FREST Ginger Tangerine',
      image: 'https://www.puredrinkology.com/recipes/orange-rosemary-collins/images/cover_hud25e0a4b2c223a3aaa6f5c31b8d6976b_206705_1000x0_resize_q75_box.jpeg',
    }
  ];

  return (
    <section id="recipes" className="bg-blue-600 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-2">THE PERFECT MIX</h2>
          <p className="text-xl text-white">Exciting new recipes with a dash of Frest zest</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {recipes.map((recipe, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="w-32 h-40 rounded-lg mx-auto mb-4 relative overflow-hidden">
                <img 
                  src={recipe.image} 
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">{recipe.name}</h3>
              <p className="text-gray-600 mb-4">{recipe.desc}</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">View Recipe</button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full hover:bg-gray-100 transition">Start Mixing</button>
        </div>
      </div>
    </section>
  );
};

export default Recipes;