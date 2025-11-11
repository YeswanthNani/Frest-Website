// import React from 'react';

// const NaturalIngredients = () => {
//   const ingredients = [
//     { name: 'Cherry', image: 'https://www.shutterstock.com/image-vector/two-cherries-isolated-on-white-600nw-2425952009.jpg' },
//     { name: 'Ginger', image: 'https://organicmandya.com/cdn/shop/files/Ginger.jpg?v=1757079802&width=1000' },
//     { name: 'Orange', image: 'https://www.fervalle.com/wp-content/uploads/2022/07/transparent-orange-apple5eacfeae85ac29.7815306015883956945475-300x300.png' },
//     { name: 'Cilantro', image: 'https://images-cdn.ubuy.ae/633ae2951f504256ad05dfc4-fresh-cilantro-bunch.jpg' },
//     { name: 'Blueberry', image: 'https://img.freepik.com/free-vector/fresh-blueberries-with-water-drops-green-leaves-white-background-realistic-vector-illustration_1284-77363.jpg?semt=ais_hybrid&w=740&q=80' }
//   ];



//   return (
//     <section className="bg-green-50 py-16">
//       <div className="container mx-auto px-4">
     
        
//         <div className="flex flex-wrap justify-center mb-12">
//           {ingredients.map((item, index) => (
//             <div key={index} className="m-4 text-center">
//               <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-2">
//                 <img 
//                   src={item.image} 
//                   alt={item.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <p className="text-gray-700">{item.name}</p>
//             </div>
//           ))}
//         </div>
        
     
//       </div>
//     </section>
//   );
// };

// export default NaturalIngredients;