import React from 'react';

const Blog = () => {
  const blogPosts = [
    {
      title: 'RED GLAM',
      desc: 'Discover the perfect balance of sweet and tart in our new berry-infused cocktail.',
      bgColor: 'bg-pink-100',
      image: 'https://www.realsimple.com/thmb/3kg1zCU09iI-W7ntdvx5Fnz2Pho=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sea-breeze-cocktail-GettyImages-1281504100-ff32383d10b449c1a517504a7ec696d3.jpg',
      linkColor: 'text-pink-600'
    },
    {
      title: 'HERBAL CONDITION',
      desc: 'Learn how herbs can elevate your cocktail experience to new heights.',
      bgColor: 'bg-green-100',
      image: 'https://www.kitchengeekery.com/_next/image?url=https%3A%2F%2Fsite.kitchengeekery.com%2Fwp-content%2Fuploads%2F2021%2F01%2Fmojito-cocktail.jpg&w=1200&q=75',
      linkColor: 'text-green-600'
    },
    {
      title: 'ROYAL ORANGE',
      desc: 'The citrus sensation that\'s taking the cocktail world by storm.',
      bgColor: 'bg-blue-100',
      image: 'https://res.cloudinary.com/htt8g4cd/image/upload/w_1920,h_1280,c_lfill,ar_3:2,g_center,f_auto,q_auto/wp/10_22_the_penicillin_cocktail_hero_gettyimages_1398262060_1920x1280',
      linkColor: 'text-blue-600'
    }
  ];

  return (
    <section id="blog" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Latest from the Blog</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {blogPosts.map((post, index) => (
            <article key={index} className={`${post.bgColor} p-6 rounded-lg shadow-md hover:shadow-xl transition`}>
              <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-600 text-sm mb-2">May 16, 2023 · 1 min read</p>
              <h3 className="font-bold text-xl mb-2">{post.title}</h3>
              <p className="text-gray-700">{post.desc}</p>
              <a href="#" className={`${post.linkColor} hover:underline mt-2 inline-block`}>Read More</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;