import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribe, setSubscribe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    setIsSubmitting(true);
    
   
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubscribe(true);
      setEmail('');
      setTimeout(() => setSubscribe(false), 5000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const navLinks = ['Home', 'Shop', 'About', 'Recipes', 'Blog'];
  const legalLinks = ['Terms & Conditions', 'Privacy Policy', 'Shipping Policy', 'Refund Policy'];
  
  
  const socialLinks = [
    { name: 'Facebook', url: 'https://www.facebook.com' },
    { name: 'Instagram', url: 'https://www.instagram.com' },
    { name: 'Twitter', url: 'https://www.twitter.com' },
    { name: 'Pinterest', url: 'https://www.pinterest.com' }
  ];

  return (
    <footer className="bg-yellow-50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-700 hover:text-purple-700 transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-700 hover:text-purple-700 transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Follow Us</h3>
            <ul className="space-y-2">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-700 hover:text-purple-700 transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-700 mb-4">Subscribe for exclusive discounts and updates:</p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email" 
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-purple-500"
                required
              />
              <div className="flex items-center">
                <input 
                  type="checkbox" 
                  id="newsletter" 
                  className="mr-2"
                  required
                />
                <label htmlFor="newsletter" className="text-gray-700 text-sm">
                  Yes, subscribe me to your newsletter.
                </label>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:bg-blue-400"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Subscribing...' : 'Submit'}
              </button>
              {subscribe && (
                <p className="text-green-600 text-sm mt-2">Thank you for subscribing!</p>
              )}
              {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
              )}
            </form>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <div className="text-2xl font-bold text-purple-700 mb-2">FREST</div>
          <p className="text-gray-600">© 2035 by Frest. Powered and secured by Yeswanth Nani </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;